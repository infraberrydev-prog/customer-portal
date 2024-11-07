import { Swiper, SwiperRef, SwiperSlide } from "swiper/react";

import "swiper/css";
import "./SignUp.scss";
import { useEffect, useRef } from "react";

import { useBreakpoint } from "utils/global";
import { SiteLogo } from "assets";
import { useMNDialogStore } from "components/MNDialog/store";
import ConsentDialog from "./ConsentDialog/ConsentDialog";
import MNOtpScreen from "components/MNOtpScreen/MNOtpScreen";
import { RENDER_PAGE } from "./config";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import { useSignUpStore } from "./useSignUpStore";
import SignUpForm from "./SignUpForm/SignUpForm";

const SignUp = () => {
  const { showDialog } = useMNDialogStore();
  // const { goTo } = useNavigateAnimation();
  const { renderPage, setRenderPage, emailAddress } = useSignUpStore();
  const swiper = useRef<SwiperRef>(null);
  const breakpoint = useBreakpoint();
  const isFirstTimeLogin = true; // todo api integration here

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

  return (
    <MNPageNavAnimation>
      <div className={`sign-up-page-content ${breakpoint}`}>
        <div className="mn-bg-pattern" />
        <div className="sign-up-container">
          <Swiper
            className="swiperSignUp"
            ref={swiper}
            noSwiping={true}
            allowTouchMove={false}
            slidesPerView={1}
            initialSlide={renderPage}
          >
            <SiteLogo className="sign-up-logo" />
            <SwiperSlide>
              <SignUpForm />
            </SwiperSlide>
            <SwiperSlide>
              <MNOtpScreen
                emailAddress={emailAddress}
                handleSubmitOTP={() => {
                  if (isFirstTimeLogin) {
                    showDialog({ dialogComponent: <ConsentDialog /> });
                  }
                }}
              />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default SignUp;
