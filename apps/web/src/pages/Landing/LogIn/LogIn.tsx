import { Swiper, SwiperRef, SwiperSlide } from "swiper/react";

import "swiper/css";
import "./LogIn.scss";
import { useEffect, useRef, useState } from "react";

import { getApiErrorMsg, useBreakpoint } from "utils/global";
import { SiteLogo } from "assets";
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
// import { useInitAuthUser } from "../../../utils/hooks/useInitAuthUser";
import { shallow } from "zustand/shallow";

const LogIn = () => {
  // const { showDialog } = useMNDialogStore();
  // const { goTo } = useNavigateAnimation();
  const { renderPage, setRenderPage, emailAddress } = useLoginStore();
  // const { handleFetchUser } = useInitAuthUser();
  const swiper = useRef<SwiperRef>(null);
  const breakpoint = useBreakpoint();
  // const isFirstTimeLogin = true; // todo api integration here
  const [authUser, setAuthToken, setAuthUser] = useAuthStore(
    (store) => [store.authUser, store.setAuthToken, store.setAuthUser],
    shallow
  );
  const { goTo } = useNavigateAnimation();

  const [isVerifyError, setIsVerifyError] = useState(false);

  useEffect(() => {
    if (swiper && swiper.current && swiper.current.swiper) {
      swiper.current.swiper.slideTo(renderPage);
    }
  }, [renderPage, swiper]);

  useEffect(() => {
    return () => {
      setRenderPage(RENDER_PAGE.login);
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
        // todo: NEW GET PROFILE API INTEGRATION
        // handleFetchUser({
        //   email: response.member.personalEmail
        //     ? response.member.personalEmail
        //     : response.member.workEmail,
        //   token: response.access,
        // });
        // TODO: REVISIT one get-profile new API is okay
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        setAuthUser({ userDetails: response.member as any });
        setAuthToken({ ...response.access });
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
            <SiteLogo className="login-form-logo" />
            <SwiperSlide>
              <LoginForm />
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
