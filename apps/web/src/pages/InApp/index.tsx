import React, { FC, memo, Suspense, useEffect, /*useMemo,*/ useRef } from "react";
import { useBreakpoint } from "utils/global";
import MNDesktopLayout from "../../components/MNDesktopLayout/MNDesktopLayout";
import { MNDialog } from "../../components/MNDialog/MNDialog";
import { IonContent, IonPage } from "@ionic/react";
import { usePageStore } from "../../stores/global/page";

import "./InApp.scss";
import { useMNSideMenuStore } from "../../components/MNSideMenu/store";
import { 
  EMPLOYEE_ALLOWED_URLS, 
  EMPLOYEE_NAV_ITEMS,
  PAYOR_ALLOWED_URLS,
  PAYOR_NAV_ITEMS } from "./config";
import { useAuthStore } from "../../stores/global/auth";
// import { shallow } from "zustand/shallow";
import MNMobileLayout from "../../components/MNMobileLayout/MNMobileLayout";
import MNMobileSideMenu from "../../components/MNSideMenu/mobile/MNMobileSideMenu";
// import ROUTES_URL from "../../routes/constants/routes";
// import { isEmpty } from "lodash";
// import { iSideMenuItem } from "../../types/Global/global";

interface iInApp {
  children: React.ReactNode;
}

const InApp: FC<iInApp> = ({ children }) => {
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";
  const contentRef = useRef<HTMLIonContentElement | null>(null);
  //const authUser = useAuthStore();
  //const isPayor = isEmpty(authUser.authUser?.employmentInformation);
  const {
    authUser,
    setIsPayor,
    setIsDependentAccount,
    setIsPrincipalAccount,
    isPayor,
  } = useAuthStore();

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

    const newIsPrincipalAccount = Boolean(
      authUser?.accountDetails?.payor &&
        authUser?.accountDetails?.accountType === "Primary"
    );
    setIsPrincipalAccount(newIsPrincipalAccount);
  }, [authUser, setIsPayor, setIsDependentAccount, setIsPrincipalAccount]);

  const { setLandingPageDivRef, setContentRef } = usePageStore();
  // const { userKppProfile } = useAuthStore((store) => {
  //   return { userKppProfile: store.userKppProfile };
  // }, shallow);

  const { setSideMenuItems } = useMNSideMenuStore();
  const { setUserAllowedUrls } = useAuthStore();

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
    setSideMenuItems(isPayor ? PAYOR_NAV_ITEMS : EMPLOYEE_NAV_ITEMS);
    // TODO: RBAC move this - transfer this somewhere in Permission , once API okay
    setUserAllowedUrls(isPayor ? PAYOR_ALLOWED_URLS : EMPLOYEE_ALLOWED_URLS);
    console.log("employee: ", EMPLOYEE_NAV_ITEMS);
  }, [isPayor]);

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
