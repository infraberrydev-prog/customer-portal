import "./EmployeeView.scss";
import { useEffect, useState } from "react";
import { IonLabel, IonSpinner } from "@ionic/react";
// import HealthGoalsWidget from "./HealthGoalsWidget/HealthGoalsWidget";
// import PartnersWidget from "./PartnersWidget/PartnersWidget";
// import NonMemberView from "pages/InApp/KonsultaProfile/NonMemberView/NonMemberView";
// import MemberCard from "./MemberCard/MemberCard";
// import philHealthIdFront from "assets/genericPNG/phil-health-id-front.png";
// import philHealthIdBack from "assets/genericPNG/phil-health-id-back.png";
import { 
  IdCard, 
  DependentCard, 
  Profile, 
  LinkIdsIcon, 
  ReferralsIcon, 
  PurchaseIcon,
} from "assets/index";
import { isEmpty } from "lodash";
import { formatToTitleCase } from "utils/lib/common";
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
import ROUTES_URL from "routes/constants/routes";
import HomeSlides from "./HomeSlides/HomeSlides";
import ProductUnlockedSuccessDialog from "pages/InApp/Purchases/ProductUnlockedDialog/ProductUnlockedDialog";
import { usePurchasesStore } from "pages/InApp/Purchases/store";
import InvalidProductCode from "pages/Landing/LogIn/ProductActivation/InvalidProductCode/InvalidProductCode";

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

const HOME_OPTIONS_EMPLOYEE = [
  {
    title: "Shop",
    url: ROUTES_URL.shop.index,
    logo: ReferralsIcon,
  },
  {
    title: "Purchases",
    url: ROUTES_URL.purchases.index,
    logo: PurchaseIcon,
  },
  {
    title: "Link IDs",
    url: ROUTES_URL.memberLinkedIds.index,
    logo: LinkIdsIcon,
  },
]

const HOME_OPTIONS_PAYOR_PRINCIPAL = [
  {
    title: "View Your Verified IDs",
    url: ROUTES_URL.memberLinkedIds.index,
    logo: IdCard,
  },
  {
    title: "View Your Dependent IDs",
    url: ROUTES_URL.memberLinkedIds.index,
    logo: DependentCard,
  },
  {
    title: "View Your Profile",
    url: ROUTES_URL.profile.index,
    logo: Profile,
  },
];

const EmployeeView = () => {
  const { authUser, isPrincipalAccount } = useAuthStore();
  const { activationSuccess } = useLoginStore();
  const { goTo } = useNavigateAnimation();
  const { setRenderPage } = useIdWidgetStore();
  const { showDialog } = useMNDialogStore();
  const {
    isLoadingActivation,
    redirectionActivateProduct
  } = useLoginStore();
  const { idCards } = useMemberCardStore();
  const [stackCards, setStackCards] = useState<StackCards>();
  const breakpoint = useBreakpoint();

  const memberId = authUser?.profile?.id;
  const { refetchUserProfile } = useFetchDigitalIds();
  const { refetchDependentIds } = useFetchDependentIds();
  const { refetchMemberLinkedIdList } = useFetchLinkedIds();
  const { activatedProductDetails } = usePurchasesStore();

  useEffect(() => {
    if (!memberId) return;
    if (isEmpty(idCards)) {
      refetchUserProfile();
      refetchMemberLinkedIdList();
      if (isPrincipalAccount) {
        refetchDependentIds();
      }
    }
  }, [memberId, idCards, isPrincipalAccount]);
  
  useEffect(() => {
    if (!redirectionActivateProduct) return;

    if (activationSuccess) {
      showDialog({
        dialogComponent: (
          <ProductUnlockedSuccessDialog 
            product={activationSuccess ? activatedProductDetails.purchase.name : ""}
          />
        ),
        hideCloseBtn: !!isLoadingActivation,
      });
    } else {
      showDialog({
        dialogComponent: (
          <InvalidProductCode type={"homepage"}/>
        ),
        hideCloseBtn: false,
      });
    }
  }, [redirectionActivateProduct, isLoadingActivation]);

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
      {/* {!!isLoadingActivation ? (
        <div className="employee-welcome-options">
          <div className="mn-flex item-center spinner">
            <IonSpinner color="primary" />
          </div>
        </div>
      ) : ( */}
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
            {isPrincipalAccount
              ? HOME_OPTIONS_PAYOR_PRINCIPAL.map((option, index) => (
                  <div className="employee-option" key={index}>
                    <IonLabel
                      className="home-option-title"
                      onClick={() => {
                        if (index == 0) {
                          setRenderPage(RENDER_PAGE_IDS.verified);
                        }
                        if (index == 1) {
                          setRenderPage(RENDER_PAGE_IDS.dependent);
                        }
                        goTo(option.url);
                      }}
                    >
                      <option.logo />
                      {option.title}
                    </IonLabel>
                    {/* <IonLabel className="option-msg">{option?.message}</IonLabel> */}
                  </div>
                ))
              : HOME_OPTIONS_EMPLOYEE.map((option, index) => (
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
                      <option.logo />
                      {option.title}
                    </IonLabel>
                    {/* <IonLabel className="option-msg">{option?.message}</IonLabel> */}
                  </div>
                ))}
          </div>
        </div>
        <div className="mn-flex column gap-16 banner">
          <HomeSlides />
          {/* {kppSignUp} */}
        </div>

        {/* <HealthGoalsWidget />
        <PartnersWidget /> */}
      </div>
      {/* )} */}
    </div>
  );
};

export default EmployeeView;
