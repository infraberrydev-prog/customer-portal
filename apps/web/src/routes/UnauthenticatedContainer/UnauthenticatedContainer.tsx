import "./UnauthenticatedContainer.scss";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { MutableRefObject, useEffect, useRef } from "react";
import useMNGoogleAnalyticsTracker from "src/utils/hooks/useMNGoogleAnalyticsTracker";
import { usePageStore } from "../../stores/global/page";
import { IonContent, IonPage, isPlatform } from "@ionic/react";
import Header from "../../components/public/Header/Header";
import Footer from "../../components/public/Footer/Footer";
import ROUTES_URL from "../constants/routes";
import { MNDialog } from "../../components/MNDialog/MNDialog";

const UnauthenticatedContainer = () => {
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

  return (
    <IonPage className="landing-page">
      <IonContent ref={contentRef} scrollY={true} scrollEvents={true}>
        <Header
          pageRef={contentRef as MutableRefObject<HTMLIonContentElement>}
        />
        {!isPlatform("mobileweb") && !isPlatform("desktop") ? ( // if Mobile build display Login screen only, like usual app
          <Navigate to={ROUTES_URL.logIn} replace />
        ) : (
          <Outlet />
        )}
        <Footer />
      </IonContent>
      <MNDialog />
    </IonPage>
  );
};

export default UnauthenticatedContainer;
