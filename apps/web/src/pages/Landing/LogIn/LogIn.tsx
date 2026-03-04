import "./LogIn.scss";
import "swiper/css";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperClass, SwiperRef, SwiperSlide } from "swiper/react";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
import { getAppConfig } from "services/payors";
import { isEmpty } from "lodash";
import { iGenericLookUpObj } from "types/Global/global";
import { shallow } from "zustand/shallow";
import { useAppSettingsStore } from "stores/global/appSettings";
import { useAuthStore } from "stores/global/auth";
import { useInitAuthUser } from "utils/hooks/useInitAuthUser";
import { useLoginStore } from "./useLoginStore";
import { useMNDialogStore } from "components/MNDialog/store";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useSubdomainValidator } from "utils/hooks/useSubdomainValidator";
import { useUpdateActiveTab } from "utils/hooks/useSwiperHelpers";
import { useVerifyProfileStore } from "../Verification/store";
import { validateOTPLogin } from "services/auth";
import { LABEL_BACK_TO_LOGIN, ScreenNames } from "utils/lib/constants";
import { LOGIN_ERRORS } from "utils/global";
import { RENDER_PAGE } from "./config";
// import { SUB_DOMAINS_SLUGS_CONFIG } from "types/Global/constants";
import { AxiosError } from "axios";
import { MNButton } from "components/MNButton/MNButton";
import ROUTES_URL from "routes/constants/routes";
import InvalidProductCode from "./ProductActivation/InvalidProductCode/InvalidProductCode";
import LoginForm from "./LoginForm/LoginForm";
import MNOtpScreen from "components/MNOtpScreen/MNOtpScreen";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import CancelActivationDialog from "./ProductActivation/CancelActivationDialog/CancelActivationDialog";
import { useCheckRedirectionActivate, useProductValidityChecker } from "utils/hooks/useProductActivation";
import { IonSpinner } from "@ionic/react";

export const handleGetAppConfig = async (payor: iGenericLookUpObj<string>) => {
  // console.log("payor code: ", payor.code);
  try {
    const configResp = await getAppConfig({ payorCode: payor.code });
    if (configResp && configResp.status.success && !isEmpty(configResp.data)) {
      return configResp.data;
    }
  } catch (error) {
    console.log("error -- ", error);
    const errorResp = getApiErrorMsg(error as unknown as AxiosError);
    console.log("App Config Error, Unable to load settings - ", errorResp);
  }
};

const LogIn = () => {
  const { goTo } = useNavigateAnimation();
  const { clearInitialDetails, resetConfirmDetails } = useVerifyProfileStore();
  const { setAppSettings } = useAppSettingsStore();
  const { showDialog } = useMNDialogStore();
  const [
    renderPage,
    setRenderPage,
    emailAddress,
    notVerified,
    token,
    prevEmailAddress,
  ] = useLoginStore(
    (state) => [
      state.renderPage,
      state.setRenderPage,
      state.emailAddress,
      state.notVerified,
      state.token,
      state.prevEmailAddress,
    ],
    shallow
  );
  const { handleFetchUser } = useInitAuthUser();
  const swiper = useRef<SwiperRef>(null);
  const breakpoint = useBreakpoint();
  const { validSubDomain, hostNamePrefix } = useSubdomainValidator();
  // const isFirstTimeLogin = true; // todo api integration here
  const [authUser, setAuthUserPayor] = useAuthStore(
    (store) => [store.authUser, store.setAuthUserPayor],
    shallow
  );
  const { setOtpError, setIsLocked, redirectionActivateProduct } = useLoginStore();
  const [isVerifyError, setIsVerifyError] = useState(false);
  const { retrievedProductCode } = useCheckRedirectionActivate();
  const { isError: isProductCodeError, isFetching: isFetchingProductCodeChecker } = useProductValidityChecker(
    retrievedProductCode ?? ""
  );
  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(
    null
  );

  useUpdateActiveTab(swiperInstance, renderPage);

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

  // !note: uncomment below if testing in local machine to validate if subdomain is allowed or okay
  // const testDomain = [
  //   "https://dev-aia-customer.mediflex.ph",
  //   "https://dev-bpi-aia-customer.mediflex.ph",
  //   "https://dev-sunlife-grepa-financials.mediflex.ph",
  //   "https://dev-oona-insurance-customer.mediflex.ph",
  //   "https://dev-customer.mediflex.ph",
  //   "https://uat-aia-customer.mediflex.ph",
  //   "https://uat-bpi-aia-customer.mediflex.ph",
  //   "https://uat-sunlife-grepa-financials.mediflex.ph",
  //   "https://uat-oona-insurance-customer.mediflex.ph",
  //   "https://uat-customer.mediflex.ph",
  //   "https://aia-customer.mediflex.ph",
  //   "https://bpi-aia-customer.mediflex.ph",
  //   "https://sunlife-grepa-financials.mediflex.ph",
  //   "https://oona-insurance-customer.mediflex.ph",
  //   "https://customer.mediflex.ph",
  // ];

  // const testHostName = [
  //   "dev-aia-customer",
  //   "dev-bpi-aia-customer",
  //   "dev-sunlife-grepa-financials",
  //   "dev-oona-insurance-customer",
  //   "dev-customer",
  //   "uat-aia-customer",
  //   "uat-bpi-aia-customer",
  //   "uat-sunlife-grepa-financials",
  //   "uat-oona-customer",
  //   "uat-customer",
  //   "aia-customer",
  //   "bpi-aia-customer",
  //   "sunlife-grepa-financials",
  //   "oona-insurance-customer",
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

  const handleSubmit = async (otpCode: string) => {
    setIsVerifyError(false);
    try {
      const response = await validateOTPLogin({
        otp: otpCode,
        token: token,
        urlHostnameOrigin: hostNamePrefix || "",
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
          const config = await handleGetAppConfig(response.member.payor);
          if (config) setAppSettings(config);
        }
      }
    } catch (error) {
      //console.log("error -- ", error);
      const errorResp = getApiErrorMsg(error as unknown as AxiosError);
      //console.log("Validate OTP Error: ", errorResp);
      setOtpError(errorResp);
      setIsVerifyError(true);
      if (errorResp === LOGIN_ERRORS.ACCOUNT_LOCKED) {
        setIsLocked(true);
        setRenderPage(RENDER_PAGE.login);
      }
    }
  };

  const backToLogin = () => {
    if (redirectionActivateProduct) {
      showDialog({ dialogComponent: <CancelActivationDialog />, hideCloseBtn: true });
    } else {
      setRenderPage(RENDER_PAGE.login);
    }
  };

  return (
    <MNPageNavAnimation>
      <div
        className={
          !validSubDomain
            ? `login-page-content ${breakpoint}`
            : `login-page-content ${breakpoint} subdomain`
        }
      >
        <div className="mn-bg-pattern" />
        {isFetchingProductCodeChecker ? (
          <div className="spinner-container">
            <div className="spinner-wrapper">
              <IonSpinner color="primary" />
            </div>
          </div>
        ):(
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
            onSwiper={(instance) => setSwiperInstance(instance)}
          >
            {!!redirectionActivateProduct && isProductCodeError ? (
              <SwiperSlide>
                <div className="login-verify-card-cntnr">
                  <div className="login-verify-cntnr mn-card secondary mn-border-color invalid-product-code">
                    <InvalidProductCode />
                  </div>
                </div>
              </SwiperSlide>
            ) : ( 
              <>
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
                      updateSwiperHeight={() => {
                        // Update Swiper height when OTP error changes
                        setTimeout(() => {
                          swiper.current?.swiper?.updateAutoHeight?.();
                        }, 100); // Delay to allow DOM update
                      }}
                    />
                  </div>

                {!validSubDomain && !redirectionActivateProduct && (
                  <div
                    className={`login-verify-cntnr mn-card secondary mn-border-color ${
                      notVerified ? "notVerified" : ""
                    }`}
                  >
                    <div className="verify-contents">
                      <div className="verify-content-title-desc dark">
                        <div className="verify-content-title">
                          Verify Your Account
                        </div>
                        <div className="verify-content-desc">
                          Haven’t verified your profile yet? Get started here.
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
                )}
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <MNOtpScreen
                emailAddress={emailAddress}
                handleSubmitOTP={handleSubmit}
                isVerifyError={isVerifyError}
                onOtpErrorChange={() => {
                  // Update Swiper height when OTP error changes
                  setTimeout(() => {
                    swiper.current?.swiper?.updateAutoHeight?.();
                  }, 100); // Delay to allow DOM update
                }}
                triggerBy={ScreenNames.LOGIN}
                backBtnLabel={LABEL_BACK_TO_LOGIN}
                handleClickBack={backToLogin}
                isTimerReset={emailAddress != prevEmailAddress}
              />
            </SwiperSlide>
              <SwiperSlide>
                <MNOtpScreen
                  emailAddress={emailAddress}
                  handleSubmitOTP={handleSubmit}
                  isVerifyError={isVerifyError}
                  onOtpErrorChange={() => {
                    // Update Swiper height when OTP error changes
                    setTimeout(() => {
                      swiper.current?.swiper?.updateAutoHeight?.();
                    }, 100); // Delay to allow DOM update
                  }}
                  triggerBy={redirectionActivateProduct 
                    ? ScreenNames.PRODUCT_ACTIVATION 
                    : ScreenNames.LOGIN}
                  backBtnLabel={redirectionActivateProduct
                    ? "Cancel"
                    : LABEL_BACK_TO_LOGIN}
                  handleClickBack={backToLogin}
                  isTimerReset={emailAddress != prevEmailAddress}
                />
              </SwiperSlide>
              </>
            )}
          </Swiper>
        </div>
      )}
      </div>
    </MNPageNavAnimation>
  );
};

export default LogIn;
