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
import { IonLabel } from "@ionic/react";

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
        <div className="simple-sign-up-footer">
          <IonLabel className="simple-text">
            mediflex_contactus@medilink.ph
          </IonLabel>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default SignUp;
