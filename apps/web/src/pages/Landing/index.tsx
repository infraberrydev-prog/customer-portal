import "./Landing.scss";
import React, {
  FC,
  lazy,
  MutableRefObject,
  Suspense,
  useState,
  useEffect,
  useRef,
} from "react";
import { Navigate, useLocation } from "react-router-dom";
import { IonContent, IonPage, IonSpinner, isPlatform } from "@ionic/react";
import { handleGetAppConfig } from "./LogIn/LogIn";
import { useAppSettingsStore } from "stores/global/appSettings";
import { usePageStore } from "../../stores/global/page";
import { useSubdomainValidator } from "utils/hooks/useSubdomainValidator";
import { useSubdomainStore } from "./LogIn/useSubdomainStore";
import { SUB_DOMAINS_SLUGS_CONFIG, SUBDOMAINS } from "types/Global/constants";
import { MNDialog } from "components/MNDialog/MNDialog";
import ROUTES_URL from "routes/constants/routes";
import useMNGoogleAnalyticsTracker from "src/utils/hooks/useMNGoogleAnalyticsTracker";
import Header from "components/public/Header/Header";

const Footer = lazy(() => import("components/public/Footer/Footer"));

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
  const { setAppSettings } = useAppSettingsStore();
  const { hostNamePrefix } = useSubdomainValidator();
  const {
    setIsOona,
    setIsSunlife,
    setIsManulife,
    setIsPcross,
    setIsMyHealth,
    cleanUpSubdomain,
  } = useSubdomainStore();
  const [isLoading, setIsLoading] = useState(true);

  const checkingSubdomain = () => {
    cleanUpSubdomain();

    if (hostNamePrefix) {
      setIsOona(
        hostNamePrefix?.includes(SUB_DOMAINS_SLUGS_CONFIG.oonaInsurance)
      );
      setIsSunlife(
        hostNamePrefix?.includes(SUB_DOMAINS_SLUGS_CONFIG.slGrepaInsurance)
      );
      setIsManulife(
        hostNamePrefix?.includes(SUB_DOMAINS_SLUGS_CONFIG.manulifeInsurance)
      );
      setIsPcross(
        hostNamePrefix?.includes(SUB_DOMAINS_SLUGS_CONFIG.pcrossInsurance)
      );
      setIsMyHealth(
        hostNamePrefix?.includes(SUB_DOMAINS_SLUGS_CONFIG.myhealthProvider)
      )
    }
  };
  const fetchConfig = async () => {
    // const hostname = "uat-oona-insurance-customer";
    try {
      for (const key in SUBDOMAINS) {
        if (hostNamePrefix?.includes(key)) {
          const config = await handleGetAppConfig(SUBDOMAINS[key]);
          if (config) {
            setAppSettings(config);
          }
          break;
        }
      }
      checkingSubdomain();
      // setIsOona(true);   // testing Oona domain
    } catch (error) {
      console.error("Error fetching app config:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchConfig();
  }, []);

  useEffect(() => {
    // window.scrollTo({ top: 0, behavior: "smooth" });
    // note in ionic-react needs to add ref to handle scroll
    if (contentRef && contentRef.current) {
      scrollToTop();
      setLandingPageDivRef(contentRef);
      setContentRef(contentRef);
    }
  }, [location, contentRef]);

  // const validSubDomain = KeyValuePair.some(slug) => urlHostname.includes(slug);
  if (isLoading) {
    return (
      <div className="landing-page center-spinner">
        <IonSpinner color="primary" />
      </div>
    );
  } else {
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
          <Suspense fallback={<></>}>
            {!isSetNewPassword && <Footer />}
          </Suspense>
        </IonContent>
        <MNDialog />
      </IonPage>
    );
  }
};

export default Landing;
