import "./LoginCredentials.scss";
import "swiper/css";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperClass, SwiperRef, SwiperSlide } from "swiper/react";
import { SiteLogo } from "assets/index";
import { shallow } from "zustand/shallow";
import { AxiosError } from "axios";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
import { validateLoginCredentials, validateOTPLogin } from "services/auth";
import { RENDER_PAGE } from "./config";
import { useAuthStore } from "stores/global/auth";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useInitAuthUser } from "utils/hooks/useInitAuthUser";
import { useLoginCredentialsStore } from "./useLoginCredentialsStore";
import ROUTES_URL from "routes/constants/routes";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import LoginCredentialsForm from "./LoginCredentialsForm/LoginCredentialsForm";
import MNOtpScreen from "components/MNOtpScreen/MNOtpScreen";
import { useSubdomainStore } from "../LogIn/useSubdomainStore";
import { useLoginStore } from "../LogIn/useLoginStore";
import { LABEL_BACK_TO_LOGIN, ScreenNames } from "utils/lib/constants";
import { LoginCredentialsData } from "types/User/users";
import { useSubdomainValidator } from "utils/hooks/useSubdomainValidator";
import { useSwiperAutoHeight } from "utils/hooks/useSwiperHelpers";

const LoginCredentials = () => {
  const { goTo } = useNavigateAnimation();
  const { handleFetchUser } = useInitAuthUser();
  const { emailAddress, renderPage, setRenderPage } =
    useLoginCredentialsStore();
  const [authUser] = useAuthStore((store) => [store.authUser], shallow);
  const [isVerifyError, setIsVerifyError] = useState(false);
  const swiper = useRef<SwiperRef>(null);
  const breakpoint = useBreakpoint();
  const { isOona } = useSubdomainStore();
  const [setOtpError, setEmailAddressDisplay, setToken, token] = useLoginStore(
    (state) => [
      state.setOtpError,
      state.setEmailAddressDisplay,
      state.setToken,
      state.token,
    ],
    shallow
  );
  const { hostNamePrefix, validSubDomain } = useSubdomainValidator();
  const [loginCredentialsData, setLoginCredentialsData] =
    useState<null | LoginCredentialsData>(null);

  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(
    null
  );
  useSwiperAutoHeight(swiperInstance);

  // TODO: refactor this - use swiper, follow the login of Login, if submit should slide to OTP screen
  useEffect(() => {
    if (swiper && swiper.current && swiper.current.swiper) {
      swiper.current.swiper.slideTo(renderPage);
    }
  }, [renderPage, swiper]);

  useEffect(() => {
    return () => {
      setRenderPage(RENDER_PAGE.loginCredentials);
    };
  }, []);

  useEffect(() => {
    if (authUser) {
      goTo(ROUTES_URL.home.index);
    }
  }, [authUser]);

  const handleSubmit = async (otpCode: string) => {
    setIsVerifyError(false);
    try {
      const response = await validateOTPLogin({
        otp: otpCode,
        token: token,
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
      }
    } catch (error) {
      console.log("error -- ", error);
      const errorResp = getApiErrorMsg(error as unknown as AxiosError);
      console.log("Validate OTP Error: ", errorResp);
      setOtpError(errorResp);
      setIsVerifyError(true);
      // setIsLocked(true);
    }
  };

  const handleSubmitLoginCredentialsForm = async (
    data: LoginCredentialsData,
    callBackFn?: () => void
  ) => {
    const response = await validateLoginCredentials({
      urlHostnameOrigin: hostNamePrefix,
      loginData: data,
      ...(validSubDomain && { urlHostnameOrigin: hostNamePrefix }),
    });
    if (response.success) {
      setLoginCredentialsData(data);
      setEmailAddressDisplay(response.masked_email);
      setToken(response.token);
      if (renderPage === RENDER_PAGE.loginCredentials) {
        setRenderPage(RENDER_PAGE.otp);
      }

      if (callBackFn) callBackFn();
    } else {
      setEmailAddressDisplay("");
      setToken("");
    }
  };

  const backToLogin = () => {
    goTo(ROUTES_URL.logIn);
  };

  return (
    <MNPageNavAnimation>
      <div className={`login-credentials-page-content ${breakpoint}`}>
        <div className="mn-bg-pattern" />
        <div className="login-credentials-form-container">
          <Swiper
            className="swiperLoginCredentials"
            ref={swiper}
            autoHeight={true}
            height={100}
            noSwiping={true}
            allowTouchMove={false}
            slidesPerView={1}
            initialSlide={renderPage}
            onSwiper={(instance) => setSwiperInstance(instance)}
          >
            {!isOona && <SiteLogo className="login-credentials-form-logo" />}
            <SwiperSlide>
              <LoginCredentialsForm
                handleSubmitForm={handleSubmitLoginCredentialsForm}
              />
            </SwiperSlide>
            <SwiperSlide>
              <MNOtpScreen
                emailAddress={emailAddress}
                handleSubmitOTP={handleSubmit}
                isVerifyError={isVerifyError}
                triggerBy={ScreenNames.CANT_LOGIN}
                backBtnLabel={LABEL_BACK_TO_LOGIN}
                handleClickBack={backToLogin}
                loginCredentialsData={loginCredentialsData}
                handleResend={handleSubmitLoginCredentialsForm}
              />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default LoginCredentials;
