import "./LoginCredentials.scss";
import "swiper/css";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperRef, SwiperSlide } from "swiper/react";
import { SiteLogo } from "assets/index";
import { shallow } from "zustand/shallow";
import { AxiosError } from "axios";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
import { validateOTPLogin } from "services/auth";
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
  const { setOtpError } = useLoginStore();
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

  const backToLogin = () => {
    setRenderPage(RENDER_PAGE.loginCredentials);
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
          >
            {!isOona && <SiteLogo className="login-credentials-form-logo" />}
            <SwiperSlide>
              <LoginCredentialsForm />
            </SwiperSlide>
            <SwiperSlide>
              <MNOtpScreen
                emailAddress={emailAddress}
                handleSubmitOTP={handleSubmit}
                isVerifyError={isVerifyError}
                triggerBy={ScreenNames.CANT_LOGIN}
                backBtnLabel={LABEL_BACK_TO_LOGIN}
                handleClickBack={backToLogin}
              />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default LoginCredentials;
