import "./EmployeeView.scss";
import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { IonLabel, IonSpinner } from "@ionic/react";
import { compact, isEmpty } from "lodash";
// import HealthGoalsWidget from "./HealthGoalsWidget/HealthGoalsWidget";
// import PartnersWidget from "./PartnersWidget/PartnersWidget";
// import NonMemberView from "pages/InApp/KonsultaProfile/NonMemberView/NonMemberView";
// import MemberCard from "./MemberCard/MemberCard";
// import philHealthIdFront from "assets/genericPNG/phil-health-id-front.png";
// import philHealthIdBack from "assets/genericPNG/phil-health-id-back.png";
import { IdCard, DependentCard, Profile, LinkIdsIcon, ReferralsIcon } from "assets/index";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useBreakpoint } from "utils/global";
import { useAuthStore } from "stores/global/auth";
import { useIdWidgetStore } from "pages/InApp/LinkedIds/IdWidget/useIdWidgetStore";
import { useMemberCardStore } from "./store";
import { useLinkedIdStore } from "../PayorView/store";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";
import { getDigitalId } from "services/auth";
import { CardTypes, iMNStackedCardDetails } from "components/MNStackedCard/MNStackedCard";
import { RENDER_PAGE_IDS } from "pages/InApp/LinkedIds/IdWidget/config";
import { formatToTitleCase } from "utils/lib/common";
import { MemberDataForm, useMediflexData, usePayorData } from "./MemberCard/provider";
import ROUTES_URL from "routes/constants/routes";
import MNStackedCard from "components/MNStackedCard/MNStackedCard";
import { useFetchLinkedIds } from "utils/hooks/useFetchLinkedIds";
import HomeSlides from "./HomeSlides/HomeSlides";
import { useReferralsStore } from "pages/InApp/Shop/store";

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

const DEFAULT_CARD = [
  {
    type: "MemberCard",
  },
] as iMNStackedCardDetails[];

const EmployeeView = () => {
  const { 
    authUser,
    setAuthMultiplePolicy, 
    isPrincipalAccount,
  } = useAuthStore();
  const { goTo } = useNavigateAnimation();
  const breakpoint = useBreakpoint();
  const { setRenderPage } = useIdWidgetStore();
  const mediflexData = useMediflexData() as MemberDataForm;
  const payorData = usePayorData() as MemberDataForm[];
  const { setMemberCardDetails } = useMemberCardStore();
  const { linkedIds } = useLinkedIdStore();
  const { updatedBrandsList, isUnlocked } = useReferralsStore();

  const [stackCards, setStackCards] = useState<iMNStackedCardDetails[]>(DEFAULT_CARD);

  const {
    error: errorUserId,
    isError: isErrorUserId,
    // data: resDigitalId,
    // isFetching: fetchingUserProfile,
    // refetch: refetchUserProfile,
  } = useQuery({
    queryKey: ["GET_USER_ID_EMPLOYEE"],
    queryFn: async () => {
      const authExternalId =
        authUser && !isEmpty(authUser) ? authUser.profile.id : "";
      if (!authExternalId) return null;
      const resp = await getDigitalId({ externalId: authExternalId });
      if (resp && resp.data) {
        setAuthMultiplePolicy([{ ...resp.data }]);
      }
      return resp.data;
    },
    refetchOnWindowFocus: false,
    retry: 1,
  });

  useMNDisplayError({
    error: errorUserId,
    isError: isErrorUserId,
  });

  const memberId = authUser?.profile?.id;
  const { refetcMemberLinkedIdList } = useFetchLinkedIds(memberId);

  useEffect(() => {
    if (memberId) refetcMemberLinkedIdList();
  }, [memberId]);

  const transformedData = useMemo(() => {
    return mediflexData ? [mediflexData, ...payorData] : payorData;
  }, [mediflexData, payorData])

  useEffect(() => {
    const otherCards = linkedIds?.length
      ? (compact(
          linkedIds.map((card) => {
            return (
              card &&
              card.frontIdUrl && {
                type: "OtherCard",
                frontSrc: card.frontIdUrl,
                backSrc: card.backIdUrl,
                isVerified: card.isVerified,
              }
            );
          })
        ) as iMNStackedCardDetails[])
      : [];

    const memberCards = transformedData.map<iMNStackedCardDetails>((item) => ({
      type: item.type,
      frontSrc: "",
      backSrc: "",
      idCardType: item.idCardType,
      isVerified: item.isVerified,
    }));

    // const referralCards = updatedBrandsList            // TODO: Preparation for refactoring after demo
    //   ?.filter((brand) => brand.status === "active")
    //   ?.map((brand) => ({
    //     type: "ReferralCard" as CardTypes,
    //     frontSrc: "",
    //     backSrc: "",
    //     isVerified: true,
    //     brandName: brand.name,
    // })) as iMNStackedCardDetails[] || [];

    const referralCards = [{
      type: "ReferralCard" as CardTypes,
      frontSrc: "",
      backSrc: "",
      isVerified: true,
      idCardType: "MetroDental",
      brandName: "MetroDental",
    }];

    // setStackCards([{ type: "MemberCard" }, ...payorCards, ...otherCards]); //do not delete. for reference
    if (isUnlocked) {
      setStackCards([...referralCards, ...memberCards, ...otherCards]);
    } else {
      setStackCards([...memberCards, ...otherCards]);
    }
    setMemberCardDetails(transformedData);
  }, [linkedIds, transformedData, updatedBrandsList]);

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
            {!stackCards || !transformedData ? (
              <IonSpinner name="crescent"></IonSpinner>
            ) : (
              <MNStackedCard cards={stackCards} data={transformedData} />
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
    </div>
  );
};

export default EmployeeView;
