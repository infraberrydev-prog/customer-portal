import "./Landing.scss";
import { Navigate, useLocation } from "react-router-dom";
import React, {
  FC,
  lazy,
  MutableRefObject,
  Suspense,
  useEffect,
  useRef,
} from "react";
import useMNGoogleAnalyticsTracker from "src/utils/hooks/useMNGoogleAnalyticsTracker";
import { usePageStore } from "../../stores/global/page";
import { IonContent, IonPage, isPlatform } from "@ionic/react";
import Header from "../../components/public/Header/Header";

import { MNDialog } from "../../components/MNDialog/MNDialog";
import ROUTES_URL from "../../routes/constants/routes";

import { useSignUpStore } from "./SignUp/useSignUpStore";

const Footer = lazy(() => import("../../components/public/Footer/Footer"));

interface iLanding {
  children: React.ReactNode;
}

const Landing: FC<iLanding> = ({ children }) => {
  const location = useLocation();
  const contentRef = useRef<HTMLIonContentElement | null>(null);
  const { setLandingPageDivRef, setContentRef } = usePageStore();
  const scrollToTop = () => {
    if (contentRef.current) {
      contentRef.current.scrollToTop(500); // smooth scroll to top - ionic - react way of scroll top
    }
  };
  useMNGoogleAnalyticsTracker();
  const path = `/${ROUTES_URL.setPassword?.split("/")[1]}`;
  const isSetNewPassword = location?.pathname.includes(path);

  const { kppFormValues } = useSignUpStore();

  console.log("KPP profile: ", kppFormValues);

  useEffect(() => {
    // window.scrollTo({ top: 0, behavior: "smooth" });
    // note in ionic-react needs to add ref to handle scroll
    if (contentRef && contentRef.current) {
      scrollToTop();
      setLandingPageDivRef(contentRef);
      setContentRef(contentRef);
    }
  }, [location, contentRef]);

  return (
    <IonPage className="landing-page">
      <IonContent ref={contentRef} scrollY={true} scrollEvents={true}>
        <Header
          pageRef={contentRef as MutableRefObject<HTMLIonContentElement>}
          hideItems={isSetNewPassword}
        />
        {!isPlatform("mobileweb") && !isPlatform("desktop") ? ( // if Mobile build display Login screen only, like usual app
          <Navigate to={ROUTES_URL.logIn} replace />
        ) : (
          children
        )}
        <Suspense fallback={<></>}>{!isSetNewPassword && <Footer />}</Suspense>
      </IonContent>
      <MNDialog />
    </IonPage>
  );
};

export default Landing;
