import "./PayorView.scss";
import { useEffect, useMemo, useState } from "react";
import {
  IonLabel,
  IonSpinner,
  IonIcon,
  IonPopover,
  IonContent,
} from "@ionic/react";
import { compact, isEmpty } from "lodash";
import { useNavigateAnimation } from "../../../../utils/hooks/useNavigateAnimation";
import { useBreakpoint } from "../../../../utils/global";
import { useAuthStore } from "../../../../stores/global/auth";
import {
  CardTypes,
  iMNStackedCardDetails,
} from "components/MNStackedCard/MNStackedCard";
import { useQuery } from "@tanstack/react-query";
import {
  getMemberLinkIdList,
  getMemberAccountDetails,
} from "services/memberManagement";
import { useMemberAccountDetailsStore } from "../EmployeeView/store";
import {
  IdCard,
  DependentCard,
  Profile,
  ReimbursementIcon,
  LoaIcon,
  LoaIconDisabled,
  LinkIdIcon,
  ReimbursementIconDisabled,
} from "assets/index";
import { useIdWidgetStore } from "pages/InApp/LinkedIds/IdWidget/useIdWidgetStore";
import { RENDER_PAGE_IDS } from "pages/InApp/LinkedIds/IdWidget/config";
import { useSubdomainValidator } from "utils/hooks/useSubdomainValidator";
import { formatToTitleCase } from "utils/lib/common";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import { alertCircleOutline } from "ionicons/icons";
import HomeBanner from "../EmployeeView/HomeBanner/HomeBanner";
import ROUTES_URL from "../../../../routes/constants/routes";
import MNStackedCard from "components/MNStackedCard/MNStackedCard";
import { getDigitalId } from "services/auth";
// import { iPayorMultipleId } from "types/User/users";
import MNWindowPeriodBanner from "components/MNWindowPeriodBanner/MNWindowPeriodBanner";
import { useWindowPeriodByAuth } from "utils/hooks/useWindowPeriod";
import MNMemberPlanStatusBanner from "components/MNMemberPlanStatusBanner/MNMemberPlanStatusBanner";
import { getAllMemberCoverages } from "services/loa-reimbursement/loaRequest";
import { useMemberCoverageStore } from "stores/global/memberCoverages";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";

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

const HOME_OPTIONS_PAYOR_DEPENDENT = [
  {
    title: "View Your Verified IDs",
    url: ROUTES_URL.memberLinkedIds.index,
    logo: IdCard,
  },
  {
    title: "View Your Other IDs",
    url: ROUTES_URL.memberLinkedIds.index,
    logo: DependentCard,
  },
  {
    title: "View Your Profile",
    url: ROUTES_URL.profile.index,
    logo: Profile,
  },
];

const HOME_OPTIONS_PAYOR_SUBDOMAIN = [
  {
    title: "Request Reimbursement",
    url: ROUTES_URL.reimbursement.request,
    logo: ReimbursementIcon,
    logoDisabled: ReimbursementIconDisabled,
  },
  {
    title: "Request LOA",
    url: ROUTES_URL.loa.request,
    logo: LoaIcon,
    logoDisabled: LoaIconDisabled,
  },
  {
    title: "Link IDs",
    url: ROUTES_URL.memberLinkedIds.index,
    logo: LinkIdIcon,
  },
];

const HOME_OPTIONS_PAYOR_SUBDOMAIN_OONA = [
  {
    title: "Request Reimbursement",
    url: ROUTES_URL.reimbursement.request,
    logo: ReimbursementIcon,
    logoDisabled: ReimbursementIconDisabled,
  },
  {
    title: "Request LOA",
    url: ROUTES_URL.loa.request,
    logo: LoaIcon,
    logoDisabled: LoaIconDisabled,
  },
  {
    title: "Submit Other Claims",
    url: ROUTES_URL.external.submitOtherClaims,
    logo: LoaIcon,
    logoDisabled: LoaIconDisabled,
  },
  {
    title: "Link IDs",
    url: ROUTES_URL.memberLinkedIds.index,
    logo: LinkIdIcon,
  },
];

const DEFAULT_CARD = [
  {
    type: "MemberCard",
  },
] as iMNStackedCardDetails[];

const PayorView = () => {
  const {
    authUser,
    isDependentAccount,
    userAllowedUrls,
    setAuthMultiplePolicy,
  } = useAuthStore();
  const { setMemberAccountDetails } = useMemberAccountDetailsStore();
  const { setRenderPage } = useIdWidgetStore();
  const { goTo } = useNavigateAnimation();
  const breakpoint = useBreakpoint();
  const { validSubDomain } = useSubdomainValidator();
  const { isOona } = useSubdomainStore();
  const { setHasLOACoverages } = useMemberCoverageStore();

  const [stackCards, setStackCards] =
    useState<iMNStackedCardDetails[]>(DEFAULT_CARD);

  const {
    error: errorUserIdPayor,
    isError: isErrorUserIdPayor,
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

  const { 
    error: errorIdListPayor,
    isError: isErrorIdListPayor,
    isLoading, 
    data 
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
    error: errorAccountDetailsPayor,
    isError: isErrorAccountDetailsPayor,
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

  const {
    error: errorCoveragePayor,
    isError: isErrorCoveragePayor,
  } = useQuery({
    queryKey: ["GET_ALL_MEMBER_COVERAGES"],
    queryFn: async () => {
      const authExternalId =
        authUser && !isEmpty(authUser) ? authUser.profile.id : "";
      if (!authExternalId) return null;
      const resp = await getAllMemberCoverages({ externalId: authExternalId });
      if (resp) {
        setHasLOACoverages(resp.isEligibleForLOARequest);
      }
      return resp;
    },
    refetchOnWindowFocus: true,
    retry: 1,
  });

  useMNDisplayError({
    error: errorUserIdPayor || errorIdListPayor || errorAccountDetailsPayor || errorCoveragePayor,
    isError: isErrorUserIdPayor || isErrorIdListPayor || isErrorAccountDetailsPayor || isErrorCoveragePayor,
  });

  const transformedData = useMemo(() => {
    return (
      resDigitalId?.payorId?.map((item) => ({
        idNo: item.cardNumber,
        id: item.memberInfo.externalId,
        type: "MemberCard" as CardTypes,
        description: item.type == "OONA" ? "OONA INSURANCE" : item.type,
        isVerified: true,
        frontIdUrl: "",
        backIdUrl: "",
        dateVerified: "",
        dateCreated: "",
        nameOnCard: item.memberInfo.nameOnCard ?? "",
        gender: item.memberInfo.gender ?? "",
        dateOfBirth: item.memberInfo.dateOfBirth ?? "",
        accountNumber: item.benefitsInformation?.policyNo ?? "",
        policyNo: item.benefitsInformation?.policyNo ?? "",
        principalName: item.benefitsInformation?.principalName ?? "",
        coverageStartDate: item.benefitsInformation?.coverageStartDate ?? "",
        coverageEndDate: item.benefitsInformation?.coverageEndDate ?? "",
        statusMovementDate: item.benefitsInformation?.statusMovementDate ?? "",
        dateIssued: item.dateIssued ?? "",
        dependents: item.benefitsInformation?.dependents || [],
        accountType: item.benefitsInformation?.accountType ?? "",
        payorType: item.type ?? "",
        relationship: item.benefitsInformation?.relationship ?? "",
        maximumCoverageLimit:
          item.benefitsInformation?.maximumCoverageLimit ?? "",
        plan: {
          code: item.benefitsInformation?.plan.code ?? "",
          description: item.benefitsInformation?.plan.description ?? "",
          addOn: item.benefitsInformation?.plan.addOn ?? "",
        },
        cardLogo: item.cardLogo,
        cardBackground: item.cardBackground,
        status: item.benefitsInformation?.status ?? undefined,
        idCardType: item.type,
      })) || []
    );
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

    const payorCards = transformedData.map<iMNStackedCardDetails>((item) => ({
      type: item.type,
      frontSrc: item.frontIdUrl || "",
      backSrc: item.backIdUrl || "",
      idCardType: item.idCardType || "",
    }));

    setStackCards([...payorCards, ...otherCards]);
  }, [data, authUser, transformedData]);

  useEffect(() => {
    return () => {
      setStackCards(DEFAULT_CARD);
    };
  }, []);

  useEffect(() => {
    setMemberAccountDetails(memberAccountDetails?.data || null);
  }, [memberAccountDetails]);

  const { plansUnderWindowPeriod } = useWindowPeriodByAuth();

  return (
    <div className={`payor-home ${breakpoint}`}>
      <div className="payor-welcome-options">
        <div className="payor-welcome-ctnr">
          <IonLabel className="welcome-greetings">{`Hi, ${
            authUser && formatToTitleCase(authUser.profile.personal.firstName)
          }!`}</IonLabel>
          <IonLabel className="welcome-msg">
            How can we help you today?
          </IonLabel>
        </div>

        <div>
          <MNWindowPeriodBanner plans={plansUnderWindowPeriod} />
          <MNMemberPlanStatusBanner />
        </div>

        <div className={`card-container ${isOona ? "isOona" : ""}`}>
          <div className={`card-stacks-container ${isOona ? "isOona" : ""}`}>
            {isLoading && memberDetailsLoading ? (
              <IonSpinner name="crescent"></IonSpinner>
            ) : (
              <MNStackedCard cards={stackCards} data={transformedData} />
            )}
          </div>
          <div className="payor-options secondary mn-bd-color">
            {validSubDomain
              ? // isOona ?
                isOona
                ? HOME_OPTIONS_PAYOR_SUBDOMAIN_OONA.map((option, index) => {
                    const isDisabled = !userAllowedUrls.includes(option.url);
                    return (
                      <div className="payor-option isOona" key={index}>
                        <IonLabel
                          className={`home-option-title ${
                            isDisabled ? "disabled" : ""
                          }`}
                          onClick={(e) => {
                            if (isDisabled) return;
                            if (index === 2) {
                              if (
                                (e.target as HTMLElement).closest(
                                  `#click-trigger-${index}`
                                )
                              )
                                return;
                              window.open(option.url, "_blank");
                              return;
                            }
                            if (index === 3) {
                              setRenderPage(RENDER_PAGE_IDS.verified);
                            }
                            goTo(option.url);
                          }}
                        >
                          {isDisabled && option.logoDisabled ? (
                            <option.logoDisabled />
                          ) : (
                            <option.logo />
                          )}
                          <div
                            className={`home-option-text
                        ${
                          isOona && option.title === "Request LOA"
                            ? "break-text-loa"
                            : option.title === "Link IDs"
                            ? "break-text-ids"
                            : ""
                        }`}
                          >
                            {option.title}
                            {isOona && index === 2 && (
                              <>
                                <IonIcon
                                  id={`click-trigger-${index}`}
                                  src={alertCircleOutline}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const trigger = document.getElementById(
                                      `click-trigger-${index}`
                                    );
                                    trigger?.click();
                                  }}
                                />
                                <IonPopover
                                  trigger={`click-trigger-${index}`}
                                  mode="ios"
                                  side="bottom"
                                  alignment="center"
                                >
                                  <IonContent className="ion-padding">
                                    For Travel, Personal Accident, Private Duty
                                    Nurse, and others.
                                  </IonContent>
                                </IonPopover>
                              </>
                            )}
                          </div>
                        </IonLabel>
                      </div>
                    );
                  })
                : HOME_OPTIONS_PAYOR_SUBDOMAIN.map((option, index) => {
                    const isDisabled = !userAllowedUrls.includes(option.url);
                    return (
                      <div className="payor-option" key={index}>
                        <IonLabel
                          className={`home-option-title ${
                            isDisabled ? "disabled" : ""
                          }`}
                          onClick={() => {
                            if (isDisabled) return;
                            if (index == 2) {
                              setRenderPage(RENDER_PAGE_IDS.verified);
                            }
                            goTo(option.url);
                          }}
                        >
                          {isDisabled && option.logoDisabled ? (
                            <option.logoDisabled />
                          ) : (
                            <option.logo />
                          )}
                          {option.title}
                        </IonLabel>
                      </div>
                    );
                  })
              : isDependentAccount
              ? HOME_OPTIONS_PAYOR_DEPENDENT.map((option, index) => (
                  <div className="payor-option" key={index}>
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
                  </div>
                ))
              : HOME_OPTIONS_PAYOR_PRINCIPAL.map((option, index) => (
                  <div className="payor-option" key={index}>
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
                  </div>
                ))}
          </div>
        </div>
        <div className="mn-flex column gap-16">
          <HomeBanner />
        </div>
      </div>
    </div>
  );
};

export default PayorView;
