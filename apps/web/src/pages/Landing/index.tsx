import "./Landing.scss";
import { Navigate, useLocation } from "react-router-dom";
import React, { FC, MutableRefObject, useEffect, useRef } from "react";
import useMNGoogleAnalyticsTracker from "src/utils/hooks/useMNGoogleAnalyticsTracker";
import { usePageStore } from "../../stores/global/page";
import { IonContent, IonPage, isPlatform } from "@ionic/react";
import Header from "../../components/public/Header/Header";
import Footer from "../../components/public/Footer/Footer";
import { MNDialog } from "../../components/MNDialog/MNDialog";
import ROUTES_URL from "../../routes/constants/routes";

interface iLanding {
  children: React.ReactNode;
}

const Landing: FC<iLanding> = ({ children }) => {
  const location = useLocation();
  const contentRef = useRef<HTMLIonContentElement | null>(null);
  const { setLandingPageDivRef } = usePageStore();
  const scrollToTop = () => {
    if (contentRef.current) {
      contentRef.current.scrollToTop(500); // smooth scroll to top - ionic - react way of scroll top
    }
  };
  useMNGoogleAnalyticsTracker();

  useEffect(() => {
    // window.scrollTo({ top: 0, behavior: "smooth" });
    // note in ionic-react needs to add ref to handle scroll
    if (contentRef && contentRef.current) {
      scrollToTop();
      setLandingPageDivRef(contentRef);
    }
  }, [location, contentRef]);

  const hideItems = location.pathname === ROUTES_URL.signUp;

  return (
    <IonPage className="landing-page">
      <IonContent ref={contentRef} scrollY={true} scrollEvents={true}>
        <Header
          pageRef={contentRef as MutableRefObject<HTMLIonContentElement>}
          hideItems={hideItems}
        />
        {!isPlatform("mobileweb") && !isPlatform("desktop") ? ( // if Mobile build display Login screen only, like usual app
          <Navigate to={ROUTES_URL.logIn} replace />
        ) : (
          children
        )}
        {!hideItems && <Footer />}
      </IonContent>
      <MNDialog />
    </IonPage>
  );
};

export default Landing;
