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
import { useSubdomainValidator } from "utils/hooks/useSubdomainValidator";
import { useSubdomainStore } from "./LogIn/useSubdomainStore";
import { SUB_DOMAINS_SLUGS_CONFIG } from "types/Global/constants";
// import { getAppConfig } from "services/payors";
// import { iGenericLookUpObj } from "types/Global/global";
// import { isEmpty } from "lodash";
// import { useAppSettingsStore } from "stores/global/appSettings";
// import { AxiosError } from "axios";
// import { getApiErrorMsg } from "utils/global";
// import { MediflexSmallLogo } from "assets/index";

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
  // const { setAppSettings } = useAppSettingsStore();
  const { hostNamePrefix } = useSubdomainValidator();
  const { setIsOona } = useSubdomainStore();

  // note: cannot use handleGetAppConfig since we need payor code from email 
  // const handleGetAppConfig = async (payor: iGenericLookUpObj<string>) => {
  //   console.log("payor code: ", payor.code);
  //   try {
  //     const configResp = await getAppConfig({ payorCode: payor.code });
  //     if (
  //       configResp &&
  //       configResp.status.success &&
  //       !isEmpty(configResp.data)
  //     ) {
  //       setAppSettings(configResp.data);
  //     }
  //   } catch (error) {
  //     console.log("error -- ", error);
  //     const errorResp = getApiErrorMsg(error as unknown as AxiosError);
  //     console.log("App Config Error, Unable to load settings - ", errorResp);
  //   }
  // };

  const checkingOona = () => { 
    hostNamePrefix && 
    setIsOona(hostNamePrefix?.includes(SUB_DOMAINS_SLUGS_CONFIG.oonaInsurance));
  };

  useEffect(() => {
    checkingOona();
  }, [])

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
