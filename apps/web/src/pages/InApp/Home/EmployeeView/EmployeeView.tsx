import { IonLabel, IonSpinner } from "@ionic/react";
import { useAuthStore } from "../../../../stores/global/auth";
import "./EmployeeView.scss";
import HomeBanner from "./HomeBanner/HomeBanner";
import { compact, isEmpty } from "lodash";
import ROUTES_URL from "../../../../routes/constants/routes";
import { useNavigateAnimation } from "../../../../utils/hooks/useNavigateAnimation";
import { useBreakpoint } from "../../../../utils/global";
// import HealthGoalsWidget from "./HealthGoalsWidget/HealthGoalsWidget";
// import PartnersWidget from "./PartnersWidget/PartnersWidget";
// import NonMemberView from "pages/InApp/KonsultaProfile/NonMemberView/NonMemberView";
// import MemberCard from "./MemberCard/MemberCard";
// import philHealthIdFront from "assets/genericPNG/phil-health-id-front.png";
// import philHealthIdBack from "assets/genericPNG/phil-health-id-back.png";
import { useEffect, useMemo, useState } from "react";
import MNStackedCard, {
  CardTypes,
} from "components/MNStackedCard/MNStackedCard";
import { iMNStackedCardDetails } from "components/MNStackedCard/MNStackedCard";
import { useQuery } from "@tanstack/react-query";
import {
  getMemberLinkIdList,
  getMemberAccountDetails,
} from "services/memberManagement";
import { useMemberAccountDetailsStore } from "./store";
import { IdCard, DependentCard, Profile } from "assets/index";
import { RENDER_PAGE_IDS } from "pages/InApp/LinkedIds/IdWidget/config";
import { useIdWidgetStore } from "pages/InApp/LinkedIds/IdWidget/useIdWidgetStore";
import { formatToTitleCase } from "utils/lib/common";
import { getDigitalId } from "services/auth";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";

const HOME_OPTIONS_EMPLOYEE = [
  {
    title: "View Your Verified IDs",
    url: ROUTES_URL.memberLinkedIds.index,
    logo: IdCard,
  },
  {
    title: "View Your Other IDs",
    // message: "Explore our range of products and services",
    url: ROUTES_URL.memberLinkedIds.index,
    logo: DependentCard,
  },
  {
    title: "View Your Profile",
    // message: "Update your personal information",
    url: ROUTES_URL.profile.index,
    logo: Profile,
  },
];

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
  const { authUser, setAuthMultiplePolicy, isPrincipalAccount } =
    useAuthStore();
  const { setMemberAccountDetails } = useMemberAccountDetailsStore();
  const { goTo } = useNavigateAnimation();
  const breakpoint = useBreakpoint();
  const { setRenderPage } = useIdWidgetStore();

  const {
    error: errorUserId,
    isError: isErrorUserId,
    data: resDigitalId,
    // isFetching: fetchingUserProfile,
    // refetch: refetchUserProfile,
  } = useQuery({
    queryKey: ["GET_USER_ID"],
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

  const [stackCards, setStackCards] =
    useState<iMNStackedCardDetails[]>(DEFAULT_CARD);

  const { 
    error: errorIdList,
    isError: isErrorIdList,
    isLoading, 
    data,
  } = useQuery({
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

  const {
    error: errorAccountDetails,
    isError: isErrorAccountDetails,
    isLoading: memberDetailsLoading, 
    data: memberAccountDetails 
  } = useQuery({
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

  useMNDisplayError({
    error: errorUserId || errorIdList || errorAccountDetails,
    isError: isErrorUserId || isErrorIdList || isErrorAccountDetails,
  });

  const transformedData = useMemo(() => {
    if (!resDigitalId) return [];

    const mediflex = resDigitalId.mediflexId
      ? {
          idNo: resDigitalId.mediflexId.cardNumber,
          id: resDigitalId.mediflexId.personalInfo.externalId,
          type: "MemberCard" as CardTypes,
          description: "MEDIFLEX",
          isVerified: true,
          frontIdUrl: "",
          backIdUrl: "",
          dateVerified: "",
          dateCreated: "",
          dateIssued: resDigitalId.mediflexId.dateIssued || "",
          nameOnCard: resDigitalId.mediflexId.personalInfo?.nameOnCard ?? "",
          gender: resDigitalId.mediflexId.personalInfo?.gender ?? "",
          dateOfBirth: resDigitalId.mediflexId.personalInfo?.dateOfBirth ?? "",
          accountNumber:
            memberAccountDetails?.data?.accountNumber?.toString() || "-",
          policyNo:
            memberAccountDetails?.data?.accountNumber?.toString() || "-",
          principalName: memberAccountDetails?.data?.principalName || "",
          coverageStartDate:
            memberAccountDetails?.data?.coverageStartDate || "-",
          coverageEndDate: memberAccountDetails?.data?.coverageEndDate || "-",
          statusMovementDate:
            memberAccountDetails?.data?.statusMovementDate || "-",
          dependents: memberAccountDetails?.data?.dependentNames || [],
          accountType: memberAccountDetails?.data?.accountType || "-",
          payorType: resDigitalId.mediflexId.type ?? "-",
          relationship: memberAccountDetails?.data.relationship || "-",
          maximumCoverageLimit:
            memberAccountDetails?.data?.maxCoverageLimit?.toString() || "-",
          plan: {
            code: memberAccountDetails?.data?.plan?.code || "-",
            description: memberAccountDetails?.data?.plan?.description || "-",
            addOn: memberAccountDetails?.data?.plan?.addOn || "-",
          },
          cardLogo: resDigitalId.mediflexId.cardLogo,
          cardBackground: resDigitalId.mediflexId.cardBackground,
          idCardType: resDigitalId.mediflexId.type,
          status: memberAccountDetails?.data?.status, // plan status
        }
      : null;

    const payorIds =
      resDigitalId.payorId?.map((item) => ({
        idNo: item.cardNumber,
        id: item.memberInfo.externalId,
        type: "MemberCard" as CardTypes,
        description: item.type === "OONA" ? "OONA INSURANCE" : item.type,
        isVerified: true,
        frontIdUrl: "",
        backIdUrl: "",
        dateVerified: "",
        dateCreated: "",
        dateIssued: item.dateIssued ?? "",
        nameOnCard: item.memberInfo?.nameOnCard ?? "",
        gender: item.memberInfo?.gender ?? "",
        dateOfBirth: item.memberInfo?.dateOfBirth ?? "",
        accountNumber: item.benefitsInformation?.policyNo ?? "",
        policyNo: item.benefitsInformation?.policyNo ?? "",
        principalName: item.benefitsInformation?.principalName ?? "",
        coverageStartDate: item.benefitsInformation?.coverageStartDate ?? "",
        coverageEndDate: item.benefitsInformation?.coverageEndDate ?? "",
        statusMovementDate: item.benefitsInformation?.statusMovementDate ?? "",
        dependents: item.benefitsInformation?.dependents || [],
        accountType: item.benefitsInformation?.accountType ?? "",
        payorType: item.type ?? "",
        relationship: item.benefitsInformation?.relationship ?? "",
        maximumCoverageLimit:
          item.benefitsInformation?.maximumCoverageLimit ?? "",
        plan: {
          code: item.benefitsInformation?.plan?.code ?? "",
          description: item.benefitsInformation?.plan?.description ?? "",
          addOn: item.benefitsInformation?.plan?.addOn ?? "",
        },
        cardLogo: item.cardLogo,
        cardBackground: item.cardBackground,
        idCardType: item.type,
        status: item.benefitsInformation?.status ?? undefined,
      })) ?? [];

    return mediflex ? [mediflex, ...payorIds] : payorIds;
  }, [resDigitalId]);

  useEffect(() => {
    const otherCards = data?.data?.length
      ? (compact(
          data.data.map((card) => {
            return (
              card &&
              card.frontIdUrl && {
                type: "OtherCard",
                frontSrc: card.frontIdUrl,
                backSrc: card.backIdUrl,
              }
            );
          })
        ) as iMNStackedCardDetails[])
      : [];

    const memberCards = transformedData.map<iMNStackedCardDetails>((item) => ({
      type: item.type,
      frontSrc: item.frontIdUrl || "",
      backSrc: item.backIdUrl || "",
      idCardType: item.idCardType,
    }));

    // setStackCards([{ type: "MemberCard" }, ...payorCards, ...otherCards]); //do not delete. for reference
    setStackCards([...memberCards, ...otherCards]);
  }, [data, authUser, transformedData]);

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
            authUser && formatToTitleCase(authUser.profile.personal.firstName)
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
                  <div className="employee-option" key={index}>
                    <IonLabel
                      className="home-option-title"
                      onClick={() => {
                        if (index == 0) {
                          setRenderPage(RENDER_PAGE_IDS.verified);
                        }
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
