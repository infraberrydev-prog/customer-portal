import React, { FC, memo, Suspense, useEffect, useMemo, useRef } from "react";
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
  HR_ALLOWED_URLS,
  HR_NAV_ITEMS,
} from "./config";
import { PAGE_VIEW_CONFIG } from "../../types/Global/constants";
import { useAuthStore } from "../../stores/global/auth";
import { shallow } from "zustand/shallow";
import MNMobileLayout from "../../components/MNMobileLayout/MNMobileLayout";
import MNMobileSideMenu from "../../components/MNSideMenu/mobile/MNMobileSideMenu";
import ROUTES_URL from "../../routes/constants/routes";
import { isEmpty } from "lodash";
import { iSideMenuItem } from "../../types/Global/global";

interface iInApp {
  children: React.ReactNode;
}

const InApp: FC<iInApp> = ({ children }) => {
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint === "mobile";
  const contentRef = useRef<HTMLIonContentElement | null>(null);

  const { setLandingPageDivRef, setContentRef } = usePageStore();
  const { pageView, userKppProfile } = useAuthStore((store) => {
    return { pageView: store.pageView, userKppProfile: store.userKppProfile };
  }, shallow);

  const { sideMenuItems, setSideMenuItems } = useMNSideMenuStore();
  const { setUserAllowedUrls } = useAuthStore();

  const scrollToTop = () => {
    if (contentRef.current) {
      contentRef.current.scrollToTop(500); // smooth scroll to top - ionic - react way of scroll top
    }
  };

  const memoEmployeeNavItems = useMemo(() => {
    return EMPLOYEE_NAV_ITEMS.map((navItem) => {
      return navItem.url === ROUTES_URL.konsultaProfile.index
        ? ({
            ...navItem,
            disabled: isEmpty(userKppProfile),
          } as iSideMenuItem)
        : navItem;
    });
  }, [userKppProfile]);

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
  console.log("pageView ---- ", pageView, sideMenuItems);
  useEffect(() => {
    setSideMenuItems(
      pageView === PAGE_VIEW_CONFIG.employee
        ? memoEmployeeNavItems
        : HR_NAV_ITEMS
    );
    // TODO: RBAC move this - transfer this somewhere in Permission , once API okay
    setUserAllowedUrls(
      pageView === PAGE_VIEW_CONFIG.employee
        ? EMPLOYEE_ALLOWED_URLS
        : HR_ALLOWED_URLS
    );
  }, [pageView, memoEmployeeNavItems]);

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
