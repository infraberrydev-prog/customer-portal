import { Outlet } from "react-router-dom";
import { Suspense, useEffect, useRef } from "react";
import { useBreakpoint } from "utils/global";
import MNDesktopLayout from "../../components/MNDesktopLayout/MNDesktopLayout";
import { MNDialog } from "../../components/MNDialog/MNDialog";
import { IonContent, IonPage } from "@ionic/react";
import { usePageStore } from "../../stores/global/page";

import "./AuthenticatedContainer.scss"

const AuthenticatedContainer = () => {
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint === "mobile";

  const contentRef = useRef<HTMLIonContentElement | null>(null);
  const { setLandingPageDivRef } = usePageStore();
  const scrollToTop = () => {
    if (contentRef.current) {
      contentRef.current.scrollToTop(500); // smooth scroll to top - ionic - react way of scroll top
    }
  };

  useEffect(() => {
    // window.scrollTo({ top: 0, behavior: "smooth" });
    // note in ionic-react needs to add ref to handle scroll
    if (contentRef && contentRef.current) {
      scrollToTop();
      setLandingPageDivRef(contentRef);
    }
  }, [location, contentRef]);

  return (
    <IonPage className="in-app-page">
      <IonContent ref={contentRef} scrollY={true} scrollEvents={true}>
        <div className="mn-page-container">
          {isMobile ? (
            <Suspense fallback={<>Loading..</>}>
              <Outlet />
            </Suspense>
          ) : (
            <MNDesktopLayout>
              <>
                <Suspense fallback={<>Loading..</>}>
                  <Outlet />
                </Suspense>
              </>
            </MNDesktopLayout>
          )}
          <MNDialog />
        </div>
      </IonContent>
    </IonPage>
  );
};

export default AuthenticatedContainer;
