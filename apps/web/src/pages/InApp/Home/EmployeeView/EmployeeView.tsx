import "./EmployeeView.scss";
import { useEffect, useRef, useState } from "react";
import { IonLabel, IonSpinner } from "@ionic/react";
// import HealthGoalsWidget from "./HealthGoalsWidget/HealthGoalsWidget";
// import PartnersWidget from "./PartnersWidget/PartnersWidget";
// import NonMemberView from "pages/InApp/KonsultaProfile/NonMemberView/NonMemberView";
// import MemberCard from "./MemberCard/MemberCard";
// import philHealthIdFront from "assets/genericPNG/phil-health-id-front.png";
// import philHealthIdBack from "assets/genericPNG/phil-health-id-back.png";
import { formatToTitleCase } from "utils/lib/common";
import { isEmpty } from "lodash";
import { logoMap } from "utils/hooks/useEmployeeAllowedUrls";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useBreakpoint } from "utils/global";
import { useAuthStore } from "stores/global/auth";
import { useIdWidgetStore } from "pages/InApp/LinkedIds/IdWidget/useIdWidgetStore";
import { useLoginStore } from "pages/Landing/LogIn/useLoginStore";
import { useMemberCardStore } from "./store";
import { useFetchLinkedIds } from "utils/hooks/useFetchLinkedIds";
import { useFetchDigitalIds } from "utils/hooks/useFetchDigitalIds";
import { useFetchDependentIds } from "utils/hooks/useFetchDependentIds";
import { useMNDialogStore } from "components/MNDialog/store";
import { 
  StackCards,
  MemberCards
} from "./provider";
import { RENDER_PAGE_IDS } from "pages/InApp/LinkedIds/IdWidget/config";
import MNStackedCard from "components/MNStackedCard/MNStackedCard";
// import ROUTES_URL from "routes/constants/routes";
import HomeSlides from "./HomeSlides/HomeSlides";
import ProductUnlockedSuccessDialog from "pages/InApp/Purchases/ProductUnlockedDialog/ProductUnlockedDialog";
import { useProfileSetupStore } from "pages/Landing/CreateAccount/useProfileSetupStore";
import ROUTES_URL from "routes/constants/routes";

// const HOME_OPTIONS_EMPLOYEE = [
//   {
//     title: "View Your Verified IDs",
//     url: ROUTES_URL.memberLinkedIds.index,
//     logo: IdCard,
//   },
//   {
//     title: "View Your Other IDs",
//     // message: "Explore our range of products and services",
//     url: ROUTES_URL.memberLinkedIds.index,
//     logo: DependentCard,
//   },
//   {
//     title: "View Your Profile",
//     // message: "Update your personal information",
//     url: ROUTES_URL.profile.index,
//     logo: Profile,
//   },
// ];

const EmployeeView = () => {
  const { authUser, isPrincipalAccount, userAllowedHomeOptions } = useAuthStore();
  const { goTo } = useNavigateAnimation();
  const { setRenderPage } = useIdWidgetStore();
  const { showDialog } = useMNDialogStore();
  const { redirectionActivateProduct } = useLoginStore();
  const { activationCode } = useProfileSetupStore();
  const { idCards } = useMemberCardStore();
  const [stackCards, setStackCards] = useState<StackCards>();
  const breakpoint = useBreakpoint();

  const memberId = authUser?.profile?.id;
  const hasFetched = useRef(false);
  const { refetchUserProfile } = useFetchDigitalIds();
  const { refetchDependentIds } = useFetchDependentIds();
  const { refetchMemberLinkedIdList } = useFetchLinkedIds();

  useEffect(() => {
    if (!memberId || hasFetched.current) return;
    if (isEmpty(idCards?.memberCards)) refetchUserProfile();
    if (isEmpty(idCards?.otherCards)) refetchMemberLinkedIdList();
    if (isPrincipalAccount && isEmpty(idCards?.dependentCards)) refetchDependentIds();

    hasFetched.current = true;
  }, [memberId, idCards, isPrincipalAccount]);
  
  useEffect(() => {
    if (!redirectionActivateProduct) return;

    showDialog({
      dialogComponent: (
        <ProductUnlockedSuccessDialog />
      ),
      hideCloseBtn: false,
    });
  }, [redirectionActivateProduct]);

  useEffect(() => {
    if (!activationCode) return;
    goTo(ROUTES_URL.purchases.index);
  }, [activationCode]);

  useEffect(() => {
    if (!idCards?.memberCards) return;
    
    const fullStack: StackCards = {
      referralCards: idCards.referralCards ?? [],
      memberCards: idCards.memberCards,
      dependentCards: {} as MemberCards,
      otherCards: idCards.otherCards ?? [],
    };
    setStackCards(fullStack);
  }, [idCards]);

  return (
    <div className={`employee-home ${breakpoint}`}>
      <div className="employee-welcome-options">
        <div className="employee-welcome-ctnr">
          <IonLabel className="welcome-greetings">{`Hi, ${
            authUser && formatToTitleCase(authUser.profile.personal.firstName)
          }!`}</IonLabel>
          <IonLabel className="welcome-msg">
            How can we help you today?
          </IonLabel>
        </div>
        <div className="card-container">
          <div className="card-stacks-container">
            {!stackCards ? (
              <IonSpinner name="crescent"></IonSpinner>
            ) : (
              <MNStackedCard cards={stackCards} />
            )}
          </div>
          <div className="employee-options secondary mn-bd-color">
            {userAllowedHomeOptions.map((option, index) => {
              const Logo = logoMap[option.logo];
              return (
                <div className="employee-option shop" key={index}>
                  <IonLabel
                    className="home-option-title"
                    onClick={() => {
                      // if (index == 0) {
                      //   setRenderPage(RENDER_PAGE_IDS.verified);
                      // }
                      if (index == 1) {
                        setRenderPage(RENDER_PAGE_IDS.other);
                      }
                      goTo(option.url);
                    }}
                  >
                    <Logo />
                    {option.title}
                  </IonLabel>
                  {/* <IonLabel className="option-msg">{option?.message}</IonLabel> */}
                </div>
              )
            })}
          </div>
        </div>
        <div className="mn-flex column gap-16 banner">
          <HomeSlides />
          {/* {kppSignUp} */}
        </div>

        {/* <HealthGoalsWidget />
        <PartnersWidget /> */}
      </div>
    </div>
  );
};

export default EmployeeView;
