import "./PayorView.scss";
import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  IonLabel,
  IonSpinner,
  IonIcon,
  IonPopover,
  IonContent,
} from "@ionic/react";
import { alertCircleOutline } from "ionicons/icons";
import { isEmpty } from "lodash";
import { formatToTitleCase } from "utils/lib/common";
import { getAllMemberCoverages } from "services/loa-reimbursement/loaRequest";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useBreakpoint } from "utils/global";
import { useAuthStore } from "stores/global/auth";
import { useIdWidgetStore } from "pages/InApp/LinkedIds/IdWidget/useIdWidgetStore";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import { useWindowPeriodByAuth } from "utils/hooks/useWindowPeriod";
import { useMemberCoverageStore } from "stores/global/memberCoverages";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";
import { useMemberCardStore } from "../EmployeeView/store";
import { useSubdomainValidator } from "utils/hooks/useSubdomainValidator";
import { useFetchLinkedIds } from "utils/hooks/useFetchLinkedIds";
import { useFetchDigitalIds } from "utils/hooks/useFetchDigitalIds";
import { useFetchDependentIds } from "utils/hooks/useFetchDependentIds";
import {
  MemberCards,
  // referralCardsData,
  StackCards,
} from "../EmployeeView/provider";
import { 
  HOME_OPTIONS_PAYOR_DEPENDENT, 
  HOME_OPTIONS_PAYOR_PRINCIPAL, 
  HOME_OPTIONS_PAYOR_SUBDOMAIN, 
  HOME_OPTIONS_PAYOR_SUBDOMAIN_OONA 
} from "utils/hooks/useEmployeeAllowedUrls";
import { RENDER_PAGE_IDS } from "pages/InApp/LinkedIds/IdWidget/config";
// import ROUTES_URL from "routes/constants/routes";
import HomeBanner from "../EmployeeView/HomeBanner/HomeBanner";
import MNStackedCard from "components/MNStackedCard/MNStackedCard";
import MNWindowPeriodBanner from "components/MNWindowPeriodBanner/MNWindowPeriodBanner";
import MNMemberPlanStatusBanner from "components/MNMemberPlanStatusBanner/MNMemberPlanStatusBanner";

const PayorView = () => {
  const { 
    authUser, 
    isPrincipalAccount, 
    isDependentAccount, 
    userAllowedUrls 
  } = useAuthStore();
  const { goTo } = useNavigateAnimation();
  const breakpoint = useBreakpoint();
  const { setRenderPage } = useIdWidgetStore();
  const { idCards } = useMemberCardStore();
  const { validSubDomain } = useSubdomainValidator();
  const { isOona } = useSubdomainStore();
  const { setHasLOACoverages } = useMemberCoverageStore();
  const [stackCards, setStackCards] = useState<StackCards>();

  const { error: errorCoveragePayor, isError: isErrorCoveragePayor } = useQuery(
    {
      queryKey: ["GET_ALL_MEMBER_COVERAGES"],
      queryFn: async () => {
        const authExternalId =
          authUser && !isEmpty(authUser) ? authUser.profile.id : "";
        if (!authExternalId) return null;
        const resp = await getAllMemberCoverages({
          externalId: authExternalId,
        });
        if (resp) {
          setHasLOACoverages(resp.isEligibleForLOARequest);
        }
        return resp;
      },
      refetchOnWindowFocus: true,
      retry: 1,
    }
  );

  useMNDisplayError({
    error: errorCoveragePayor,
    isError: isErrorCoveragePayor,
  });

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
    if (!idCards?.memberCards) return;

    const fullStack: StackCards = {
      // referralCards: idCards.referralCards,
      referralCards: [],
      memberCards: {
        mediflexCard: [],
        payorCard: idCards.memberCards.payorCard ?? [],
      },
      dependentCards: {} as MemberCards,
      otherCards: idCards.otherCards ?? [],
    };
    setStackCards(fullStack);
  }, [idCards]);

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
            {!stackCards ? (
              <IonSpinner name="crescent"></IonSpinner>
            ) : (
              <MNStackedCard cards={stackCards} />
            )}
          </div>
          <div className="payor-options secondary mn-bd-color">
            {validSubDomain
              ? isOona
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
