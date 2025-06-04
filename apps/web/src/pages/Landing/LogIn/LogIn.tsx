import { Swiper, SwiperRef, SwiperSlide } from "swiper/react";

import "swiper/css";
import "./LogIn.scss";
import { useEffect, useRef, useState } from "react";

import { getApiErrorMsg, useBreakpoint } from "utils/global";
// import { useMNDialogStore } from "components/MNDialog/store";
// import ConsentDialog from "./ConsentDialog/ConsentDialog";
import { useLoginStore } from "./useLoginStore";
import LoginForm from "./LoginForm/LoginForm";
import MNOtpScreen from "components/MNOtpScreen/MNOtpScreen";
import { RENDER_PAGE } from "./config";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import ROUTES_URL from "routes/constants/routes";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useAuthStore } from "stores/global/auth";
// import { includes } from "lodash";
import { validateOTPLogin } from "../../../services/auth";
import { AxiosError } from "axios";
import { useInitAuthUser } from "../../../utils/hooks/useInitAuthUser";
import { shallow } from "zustand/shallow";
import { MNButton } from "../../../components/MNButton/MNButton";
import { useVerifyProfileStore } from "../Verification/store";
import { isEmpty } from "lodash";
import { iGenericLookUpObj } from "../../../types/Global/global";
import { getAppConfig } from "../../../services/payors";
import { useAppSettingsStore } from "../../../stores/global/appSettings";
import { SUB_DOMAINS_SLUGS_CONFIG } from "../../../types/Global/constants";

const LogIn = () => {
  // const { showDialog } = useMNDialogStore();
  const { goTo } = useNavigateAnimation();
  const { clearInitialDetails, resetConfirmDetails } = useVerifyProfileStore();
  const { setAppSettings } = useAppSettingsStore();
  const { renderPage, setRenderPage, emailAddress, notVerified } =
    useLoginStore();
  const { handleFetchUser } = useInitAuthUser();
  const swiper = useRef<SwiperRef>(null);
  const breakpoint = useBreakpoint();
  // const isFirstTimeLogin = true; // todo api integration here
  const [authUser, setAuthUserPayor] = useAuthStore(
    (store) => [store.authUser, store.setAuthUserPayor],
    shallow
  );
  const [isVerifyError, setIsVerifyError] = useState(false);

  useEffect(() => {
    if (swiper && swiper.current && swiper.current.swiper) {
      swiper.current.swiper.slideTo(renderPage);
    }
  }, [renderPage, swiper]);

  useEffect(() => {
    return () => {
      setRenderPage(RENDER_PAGE.login);
      clearInitialDetails();
      resetConfirmDetails();
    };
  }, []);

  useEffect(() => {
    if (authUser) {
      goTo(ROUTES_URL.home.index);
    }
  }, [authUser]);

  const flattenHostNameSlug = (hostname: string): string => {
    // Match optional environment prefix, payor part, and customer suffix
    const match = hostname.match(/^(dev-|uat-)?(.+?)(-customer)$/);

    if (!match) return hostname; // fallback if format is unexpected

    const env = match[1] || ""; // dev- or uat-
    const payor = match[2].replace(/-/g, ""); // remove dashes from payor only
    const suffix = match[3]; // -customer

    return `${env}${payor}${suffix}`;
  };

  // !note: uncomment below if testing in local machine to validate if subdomain is allowed or okay
  // const testDomain = [
  //   "https://dev-aia-customer.mediflex.ph",
  //   "https://dev-bpi-aia-customer.mediflex.ph",
  //   "https://dev-sunlife-grepa-financials-customer.mediflex.ph",
  //   "https://dev-oona-customer.mediflex.ph",
  //   "https://dev-customer.mediflex.ph",
  //   "https://uat-aia-customer.mediflex.ph",
  //   "https://uat-bpi-aia-customer.mediflex.ph",
  //   "https://uat-sunlife-grepa-financials-customer.mediflex.ph",
  //   "https://uat-oona-customer.mediflex.ph",
  //   "https://uat-customer.mediflex.ph",
  //   "https://aia-customer.mediflex.ph",
  //   "https://bpi-aia-customer.mediflex.ph",
  //   "https://sunlife-grepa-financials-customer.mediflex.ph",
  //   "https://oona-customer.mediflex.ph",
  //   "https://customer.mediflex.ph",
  // ];

  // const testHostName = [
  //   "dev-aia-customer",
  //   "dev-bpi-aia-customer",
  //   "dev-sunlife-grepa-financials-customer",
  //   "dev-oona-customer",
  //   "dev-customer",
  //   "uat-aia-customer",
  //   "uat-bpi-aia-customer",
  //   "uat-sunlife-grepa-financials-customer",
  //   "uat-oona-customer",
  //   "uat-customer",
  //   "aia-customer",
  //   "bpi-aia-customer",
  //   "sunlife-grepa-financials-customer",
  //   "oona-customer",
  //   "customer",
  // ];

  // useEffect(() => {
  //   const keyValue = Object.values(SUB_DOMAINS_SLUGS_CONFIG);
  //   console.log(keyValue);
  //   const allowedSubdomains = testHostName.map((domain) => {
  //     const subdomain = domain.split(".")[0]; // "dev-aia-customer"
  //     const cleanSubDomain = flattenHostNameSlug(subdomain);
  //     const isValid = keyValue.some((slug) => cleanSubDomain.includes(slug));
  //     return {
  //       domain,
  //       allowed: isValid,
  //       cleanSubDomain,
  //     };
  //   });

  //   console.log("allowedSubdomains ---- ", allowedSubdomains);
  // }, []);

  const keyValue = Object.values(SUB_DOMAINS_SLUGS_CONFIG);
  const urlHostname = flattenHostNameSlug(window.location.hostname);
  const hostNamePrefix =
    urlHostname && !isEmpty(urlHostname) ? urlHostname.split(".")[0] : null;
  const validSubDomain = keyValue.some((slug) => urlHostname.includes(slug));
  console.log("validSubDomain --- ", validSubDomain, hostNamePrefix);

  const handleGetAppConfig = async (payor: iGenericLookUpObj<string>) => {
    try {
      const configResp = await getAppConfig({ payorCode: payor.code });
      if (
        configResp &&
        configResp.status.success &&
        !isEmpty(configResp.data)
      ) {
        setAppSettings(configResp.data);
      }
    } catch (error) {
      console.log("error -- ", error);
      const errorResp = getApiErrorMsg(error as unknown as AxiosError);
      console.log("App Config Error, Unable to load settings - ", errorResp);
    }
  };

  const handleSubmit = async (otpCode: string) => {
    setIsVerifyError(false);
    try {
      const response = await validateOTPLogin({
        email: emailAddress,
        otp: otpCode,
      });
      if (response && response.access && response.member) {
        handleFetchUser({
          email: response.member.workEmail
            ? response.member.workEmail
            : response.member.personalEmail
            ? response.member.personalEmail
            : "",
          token: response.access,
        });
        if (
          response.member &&
          response.member.payor &&
          !isEmpty(response.member.payor.code) &&
          validSubDomain
        ) {
          setAuthUserPayor(response.member.payor);
          handleGetAppConfig(response.member.payor);
        }
      }
    } catch (error) {
      console.log("error -- ", error);
      const errorResp = getApiErrorMsg(error as unknown as AxiosError);
      console.log("Validate OTP Error: ", errorResp);
      setIsVerifyError(true);
    }
  };

  return (
    <MNPageNavAnimation>
      <div className={`login-page-content ${breakpoint}`}>
        <div className="mn-bg-pattern" />
        <div className="login-form-container">
          <Swiper
            className="swiperLogin"
            ref={swiper}
            autoHeight={true}
            height={100}
            noSwiping={true}
            allowTouchMove={false}
            slidesPerView={1}
            initialSlide={renderPage}
          >
            <SwiperSlide>
              <div className="login-verify-card-cntnr">
                <div
                  className={`login-verify-cntnr mn-card secondary mn-border-color ${
                    notVerified ? "notVerified" : ""
                  }`}
                >
                  <LoginForm
                    validSubDomain={validSubDomain}
                    hostNamePrefix={hostNamePrefix}
                  />
                  <div className="mn-divider vertical padded" />
                  <div className="verify-contents">
                    <div className="verify-content-title-desc dark">
                      <div className="verify-content-title">
                        Verify Your Account
                      </div>
                      <div className="verify-content-desc">
                        Are you part of an organization but haven't verified
                        your profile? Get started here.
                      </div>
                      <MNButton
                        className="start-verify-btn ion-no-margin ion-no-padding"
                        onClick={() => {
                          goTo(ROUTES_URL.account.verify);
                        }}
                      >
                        Start Verifying Account
                      </MNButton>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <MNOtpScreen
                emailAddress={emailAddress}
                handleSubmitOTP={handleSubmit}
                isVerifyError={isVerifyError}
              />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default LogIn;
