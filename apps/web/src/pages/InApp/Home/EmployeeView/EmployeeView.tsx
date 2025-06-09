import { IonLabel, IonSpinner } from "@ionic/react";
import { useAuthStore } from "../../../../stores/global/auth";
import "./EmployeeView.scss";
import HomeBanner from "./HomeBanner/HomeBanner";
import { compact, isEmpty, startCase } from "lodash";
import ROUTES_URL from "../../../../routes/constants/routes";
import { useNavigateAnimation } from "../../../../utils/hooks/useNavigateAnimation";
import { useBreakpoint } from "../../../../utils/global";
// import HealthGoalsWidget from "./HealthGoalsWidget/HealthGoalsWidget";
// import PartnersWidget from "./PartnersWidget/PartnersWidget";
// import NonMemberView from "pages/InApp/KonsultaProfile/NonMemberView/NonMemberView";
// import MemberCard from "./MemberCard/MemberCard";
// import philHealthIdFront from "assets/genericPNG/phil-health-id-front.png";
// import philHealthIdBack from "assets/genericPNG/phil-health-id-back.png";
import { useEffect, useState } from "react";
import MNStackedCard from "components/MNStackedCard/MNStackedCard";
import { iMNStackedCardDetails } from "components/MNStackedCard/MNStackedCard";
import { useQuery } from "@tanstack/react-query";
import {
  getMemberLinkIdList,
  getMemberAccountDetails,
} from "services/memberManagement";
import { useMemberAccountDetailsStore } from "./store";
import {
  // IdCard,
  // DependentCard,
  // Profile,
  ReimbursementIcon,
  LoaIcon,
  LinkIdIcon,
} from "assets/index";
import { RENDER_PAGE_IDS } from "pages/InApp/LinkedIds/IdWidget/config";
import { useIdWidgetStore } from "pages/InApp/LinkedIds/IdWidget/useIdWidgetStore";
// import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";

// const HOME_OPTIONS = [
//   {
//     title: "View Your Verified IDs",
//     url: ROUTES_URL.memberLinkedIds.index,
//     logo: IdCard,
//   },
//   {
//     title: "View Your Others IDs",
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

const DEFAULT_CARD = [
  {
    type: "MemberCard",
  },
] as iMNStackedCardDetails[];

const EmployeeView = () => {
  const {
    authUser,
    setIsPayor,
    isDependentAccount,
    setIsDependentAccount,
    isPayor,
    // isDependentAccount
  } = useAuthStore();
  const { setMemberAccountDetails } = useMemberAccountDetailsStore();
  const { goTo } = useNavigateAnimation();
  const breakpoint = useBreakpoint();
  const { setRenderPage } = useIdWidgetStore();
  // const { currentStep, setCurrentStep } =
  //   useMNProgressStepperStore();
  // const isPayor =
  //   authUser &&
  //   authUser.accountDetails &&
  //   authUser.accountDetails.accountNumber &&
  //   authUser.accountDetails.payor;
  // const kppSignUp = useMemo(() => {
  //   if (!userKppProfile) return <NonMemberView />;
  // }, [userKppProfile]);

  // const isDependentAccount =
  //   authUser &&
  //   authUser.accountDetails &&
  //   authUser.accountDetails.payor &&
  //   authUser.accountDetails.accountType === "Dependent";

  useEffect(() => {
    const newIsPayor = Boolean(
      authUser?.accountDetails?.accountNumber && authUser?.accountDetails?.payor
    );
    setIsPayor(newIsPayor);

    const newIsDependentAccount = Boolean(
      authUser?.accountDetails?.payor &&
        authUser?.accountDetails?.accountType === "Dependent"
    );
    setIsDependentAccount(newIsDependentAccount);
  }, [authUser, setIsPayor, setIsDependentAccount]);

  // const HOME_OPTIONS_PAYOR = [
  //   {
  //     title: "View Your Verified IDs",
  //     url: ROUTES_URL.memberLinkedIds.index,
  //     logo: IdCard,
  //   },
  //   ...(isDependentAccount
  //     ? [
  //         {
  //           title: "View Your Others IDs",
  //           // message: "Explore our range of products and services",
  //           url: ROUTES_URL.memberLinkedIds.index,
  //           logo: DependentCard,
  //         },
  //       ]
  //     : [
  //         {
  //           title: "View Your Dependents IDs",
  //           url: ROUTES_URL.memberLinkedIds.index,
  //           logo: DependentCard,
  //         },
  //       ]),
  //   {
  //     title: "View Your Profile",
  //     // message: "Update your personal information",
  //     url: ROUTES_URL.profile.index,
  //     logo: Profile,
  //   },
  // ];

  const HOME_OPTIONS_PAYOR = [
    {
      title: "Request Reimbursement",
      url: ROUTES_URL.reimbursementRequest.request,
      logo: ReimbursementIcon,
    },
    {
      title: "Request LOA",
      url: ROUTES_URL.loaRequest.request,
      logo: LoaIcon,
    },
    {
      title: "Link IDs",
      // message: "Explore our range of products and services",
      url: ROUTES_URL.memberLinkedIds.index,
      logo: LinkIdIcon,
    },
  ];

  const [stackCards, setStackCards] =
    useState<iMNStackedCardDetails[]>(DEFAULT_CARD);

  const { isLoading, data } = useQuery({
    queryKey: ["GET_MEMBER_LINK_ID_LIST", authUser],
    queryFn: async () => {
      const id = authUser?.profile?.id;
      const resp = await getMemberLinkIdList({
        memberExternalId: id || "",
        pageNumber: 1,
        displayPerPage: 10,
      });

      return resp;
    },
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const { isLoading: memberDetailsLoading, data: memberAccountDetails } =
    useQuery({
      queryKey: ["GET_MEMBER_ACCOUNT_DETAILS"],
      queryFn: async () => {
        const id = authUser?.profile?.id;
        const resp = await getMemberAccountDetails({
          externalId: id || "",
        });

        return resp;
      },
      refetchOnWindowFocus: false,
      retry: 1,
    });

  useEffect(() => {
    if (data?.data.length) {
      const otherCards =
        data && !isEmpty(data?.data)
          ? (compact(
              data.data.map((card) => {
                return (
                  card &&
                  card.frontIdUrl && {
                    type: "OtherCard",
                    frontSrc: card.frontIdUrl ? card.frontIdUrl : "",
                    backSrc: card.backIdUrl ? card.backIdUrl : "",
                  }
                );
              })
            ) as iMNStackedCardDetails[])
          : [];

      //prevent duplicates one the user added new or delete an ID
      setStackCards([
        {
          type: "MemberCard",
        },
        ...otherCards,
      ]);
    }
  }, [data, authUser]);

  useEffect(() => {
    return () => {
      setStackCards(DEFAULT_CARD);
    };
  }, []);

  useEffect(() => {
    setMemberAccountDetails(memberAccountDetails?.data || null);
  }, [memberAccountDetails]);

  return (
    <div className={`employee-home ${breakpoint}`}>
      <div className="employee-welcome-options">
        <div className="employee-welcome-ctnr">
          <IonLabel className="welcome-greetings">{`Hi, ${
            authUser && startCase(authUser.profile.personal.firstName)
          }!`}</IonLabel>
          <IonLabel className="welcome-msg">
            How can we help you today?
          </IonLabel>
        </div>
        <div className="card-container">
          <div className="card-stacks-container">
            {isLoading && memberDetailsLoading ? (
              <IonSpinner name="crescent"></IonSpinner>
            ) : (
              <MNStackedCard cards={stackCards} />
            )}
          </div>
          <div className="employee-options secondary mn-bd-color">
            {(isPayor ? HOME_OPTIONS_PAYOR : HOME_OPTIONS_PAYOR).map(
              (option, index) => (
                <div className="employee-option" key={index}>
                  <IonLabel
                    className="home-option-title"
                    onClick={() => {
                      if (index == 0) {
                        setRenderPage(RENDER_PAGE_IDS.verified);
                      }
                      if (index == 1) {
                        setRenderPage(
                          isPayor && !isDependentAccount
                            ? RENDER_PAGE_IDS.dependent
                            : RENDER_PAGE_IDS.other
                        );
                      }
                      goTo(option.url);
                    }}
                  >
                    <option.logo />
                    {option.title}
                  </IonLabel>
                  {/* <IonLabel className="option-msg">{option?.message}</IonLabel> */}
                </div>
              )
            )}
          </div>
        </div>
        <div className="mn-flex column gap-16">
          <HomeBanner />
          {/* {kppSignUp} */}
        </div>

        {/* <HealthGoalsWidget />
        <PartnersWidget /> */}
      </div>
    </div>
  );
};

export default EmployeeView;
