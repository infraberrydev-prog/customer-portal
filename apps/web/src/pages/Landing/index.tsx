import "./Landing.scss";
import { useState } from "react";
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
import { IonContent, IonPage, IonSpinner, isPlatform } from "@ionic/react";
import Header from "../../components/public/Header/Header";

import { MNDialog } from "../../components/MNDialog/MNDialog";
import ROUTES_URL from "../../routes/constants/routes";
import { useSubdomainValidator } from "utils/hooks/useSubdomainValidator";
import { useSubdomainStore } from "./LogIn/useSubdomainStore";
import { SUB_DOMAINS_SLUGS_CONFIG } from "types/Global/constants";
import { handleGetAppConfig } from "./LogIn/LogIn";
import { useAppSettingsStore } from "stores/global/appSettings";
import { iGenericLookUpObj } from "types/Global/global";

const Footer = lazy(() => import("../../components/public/Footer/Footer"));

interface iLanding {
  children: React.ReactNode;
}

const subdomains: Record<string, iGenericLookUpObj<string>> = {
  oona: {
    code: "OONA",
    description: "OONA",
  },
  aia: {
    code: "AIA",
    description: "AIA",
  },
  "sunlife-grepa-financials": {
    code: "SUNLIFE",
    description: "SUNLIFE",
  },
  manulife: {
    code: "MANULIFE",
    description: "MANULIFE",
  },
  "pacific-cross": {
    code: "PCROSS",
    description: "PCROSS",
  },
};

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
  const { setIsOona, setIsSunlife, setIsManulife, setIsPcross, cleanUpSubdomain } = useSubdomainStore();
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
    }
  };
  const fetchConfig = async () => {
    // const hostname = "uat-oona-insurance-customer";
    try {
      console.log("subdimains: ", subdomains);
      console.log("hostname: ", hostNamePrefix);
      for (const key in subdomains) {
        if (hostNamePrefix?.includes(key)) {
          const config = await handleGetAppConfig(subdomains[key]);
          if (config) {
            setAppSettings(config);
            console.log(hostNamePrefix);
          }
          break;
        }
      }
      console.log("subdomain: ", checkingSubdomain());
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
