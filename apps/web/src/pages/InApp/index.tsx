import "./InApp.scss";
import React, {
  FC,
  memo,
  Suspense,
  useEffect,
  useRef,
} from "react";
import { IonContent, IonPage } from "@ionic/react";
import { getACLListByPlan } from "utils/lib/planUtils";
import { getEmployeeAllowedUrls } from "utils/hooks/useEmployeeAllowedUrls";
import { useAuthStore } from "stores/global/auth";
import { useBreakpoint } from "utils/global";
import { useMemberCoverageStore } from "stores/global/memberCoverages";
import { useMNSideMenuStore } from "components/MNSideMenu/store";
import { usePageStore } from "stores/global/page";
import { usePlanStatus } from "utils/hooks/usePlanStatus";
import { useSubdomainValidator } from "utils/hooks/useSubdomainValidator";
import { MNDialog } from "components/MNDialog/MNDialog";
import {
  EMPLOYEE_ALLOWED_URLS,
  EMPLOYEE_NAV_ITEMS,
  PAYOR_ALLOWED_URLS,
  PAYOR_NAV_ITEMS,
  PROVIDER_ALLOWED_URLS,
  PROVIDER_NAV_ITEMS,
} from "./config";
import { MEMBER_PLAN_STATUS } from "types/Global/constants";
import ROUTES_URL from "routes/constants/routes";
import MNMobileLayout from "components/MNMobileLayout/MNMobileLayout";
import MNMobileSideMenu from "components/MNSideMenu/mobile/MNMobileSideMenu";
import MNDesktopLayout from "components/MNDesktopLayout/MNDesktopLayout";

interface iInApp {
  children: React.ReactNode;
}

const InApp: FC<iInApp> = ({ children }) => {
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";
  const contentRef = useRef<HTMLIonContentElement | null>(null);
  const {
    authMultiplePolicy,
    setIsPayor,
    setIsProvider,
    setIsDependentAccount,
    setIsPrincipalAccount,
    isPayor,
    isProvider,
    authUser, 
    setUserAllowedUrls,
  } = useAuthStore();
  const { 
    validSubDomain,
    showsPayor,
    showsProvider,
  } = useSubdomainValidator();
  const {
    hasPlanSuspended,
    hasPlanCancelled,
    hasPlanWindowPeriod,
    hasPlanActive,
    hasPlanExpired,
  } = usePlanStatus();
  const { hasLOACoverages } = useMemberCoverageStore();

  useEffect(() => {
    const newIsPayor = !!validSubDomain && showsPayor;
    setIsPayor(newIsPayor);
    const newIsProvider = !!validSubDomain && showsProvider;
    setIsProvider(newIsProvider);
    // setIsPayor(true) // --> to test payor accounts

    const isPrincipal = authMultiplePolicy?.some(policy =>
      policy?.payorId?.some(payor =>
        payor?.benefitsInformation?.accountType === "Principal"
      )
    );
    setIsPrincipalAccount(!!isPrincipal);
    setIsDependentAccount(!isPrincipal);

  }, [authMultiplePolicy, setIsPayor, setIsDependentAccount, setIsPrincipalAccount]);

  const { setLandingPageDivRef, setContentRef } = usePageStore();
  // const { userKppProfile } = useAuthStore((store) => {
  //   return { userKppProfile: store.userKppProfile };
  // }, shallow);

  const { setSideMenuItems } = useMNSideMenuStore();

  const scrollToTop = () => {
    if (contentRef.current) {
      contentRef.current.scrollToTop(500); // smooth scroll to top - ionic - react way of scroll top
    }
  };

  // const memoNavItems = useMemo(() => {
  //   const navItems = isPayor ? PAYOR_NAV_ITEMS : EMPLOYEE_NAV_ITEMS;
  //   return navItems.map((navItem) => {
  //     return navItem.url === ROUTES_URL.konsultaProfile.index
  //       ? ({
  //           ...navItem,
  //           disabled: isEmpty(userKppProfile),
  //         } as iSideMenuItem)
  //       : navItem;
  //   });
  // }, [userKppProfile]);

  useEffect(() => {
    // window.scrollTo({ top: 0, behavior: "smooth" });
    // note in ionic-react needs to add ref to handle scroll
    if (contentRef && contentRef.current) {
      scrollToTop();
      setLandingPageDivRef(contentRef);
      setContentRef(contentRef);
    }
  }, [location, contentRef]);

  // TODO: RBAC move this - handle the HR / EMPLOYEE items here
  useEffect(() => {
    const excludedUrlsByPlanStatus = getACLListByPlan(
      [
        hasPlanSuspended ? MEMBER_PLAN_STATUS.SUSPENDED : null,
        hasPlanCancelled ? MEMBER_PLAN_STATUS.CANCELLED : null,
        hasPlanWindowPeriod ? MEMBER_PLAN_STATUS.UNDER_WINDOW_PERIOD : null,
        hasPlanActive ? MEMBER_PLAN_STATUS.ACTIVE : null,
        hasPlanExpired ? MEMBER_PLAN_STATUS.EXPIRED : null,
      ].filter((e) => !!e)
    );
    
    const excludedUrlsByCoverages = !hasLOACoverages
        ? [ROUTES_URL.loa.request]
        : [];
    // Get not allowed URLs
    const notAllowedUrlsCheckers: ((url: string) => boolean)[] = [
      (url) => excludedUrlsByPlanStatus.includes(url),
      (url) => excludedUrlsByCoverages.includes(url),
    ];
    const allowedUrls = getEmployeeAllowedUrls(
      authUser?.canRefer ?? false, 
      isProvider ? [...PROVIDER_ALLOWED_URLS] : [...EMPLOYEE_ALLOWED_URLS]
    );

    setSideMenuItems(
      isPayor
        ? PAYOR_NAV_ITEMS.map((item) => {
            if (notAllowedUrlsCheckers.some((check) => check(item.url))) {
              return { ...item, ...{ disabled: true } };
            }
            return item;
          })
        : isProvider
          ? PROVIDER_NAV_ITEMS
          : EMPLOYEE_NAV_ITEMS
    );
    // TODO: RBAC move this - transfer this somewhere in Permission , once API okay
    setUserAllowedUrls(
      isPayor
        ? PAYOR_ALLOWED_URLS.filter(
            (item) => !notAllowedUrlsCheckers.some((check) => check(item))
          )
        : allowedUrls
    );
  }, [
    isPayor,
    hasPlanSuspended,
    hasPlanCancelled,
    hasPlanExpired,
    hasPlanWindowPeriod,
    hasPlanActive,
    hasLOACoverages,
  ]);

  return (
    <>
      {isMobile && <MNMobileSideMenu />}
      <IonPage className="in-app-page" id="main-content">
        <IonContent ref={contentRef} scrollY={true} scrollEvents={true}>
          <div className="mn-page-container">
            {isMobile ? (
              <MNMobileLayout>
                <Suspense fallback={<>Loading..</>}>{children}</Suspense>
              </MNMobileLayout>
            ) : (
              <MNDesktopLayout>
                <Suspense fallback={<>Loading..</>}>{children}</Suspense>
              </MNDesktopLayout>
            )}
            <MNDialog />
          </div>
        </IonContent>
      </IonPage>
    </>
  );
};

export default memo(InApp);
