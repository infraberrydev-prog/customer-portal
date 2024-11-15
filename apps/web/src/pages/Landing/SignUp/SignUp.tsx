import { Swiper, SwiperRef, SwiperSlide } from "swiper/react";

import "swiper/css";
import "./SignUp.scss";
import { useEffect, useRef } from "react";

import { useBreakpoint } from "utils/global";
import { SiteLogo } from "assets";
// import { useMNDialogStore } from "components/MNDialog/store";
// import ConsentDialog from "./ConsentDialog/ConsentDialog";
import { RENDER_PAGE } from "./config";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import { useSignUpStore } from "./useSignUpStore";
import SignUpForm from "./SignUpForm/SignUpForm";
import KPPForm from "./KPPForm/KPPForm";
import Summary from "./Summary/Summary";

const SignUp = () => {
  // const { showDialog } = useMNDialogStore();
  // const { goTo } = useNavigateAnimation();
  const { renderPage, setRenderPage, resetSignUp } = useSignUpStore();
  const swiper = useRef<SwiperRef>(null);
  const breakpoint = useBreakpoint();
  // const isFirstTimeLogin = true; // todo api integration here

  useEffect(() => {
    if (swiper && swiper.current && swiper.current.swiper) {
      swiper.current.swiper.slideTo(renderPage);
    }
  }, [renderPage, swiper]);

  useEffect(() => {
    return () => {
      setRenderPage(RENDER_PAGE.signUp);
      resetSignUp();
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
            // autoHeight={true}
          >
            <SiteLogo className="sign-up-logo" />
            <SwiperSlide>
              <SignUpForm />
            </SwiperSlide>
            <SwiperSlide>
              <KPPForm />
            </SwiperSlide>
            <SwiperSlide>
              <Summary />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default SignUp;
