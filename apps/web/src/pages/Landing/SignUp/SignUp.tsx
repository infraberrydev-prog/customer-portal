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
import { usePageStore } from "../../../stores/global/page";

const SignUp = () => {
  // const { showDialog } = useMNDialogStore();
  // const { goTo } = useNavigateAnimation();
  const { renderPage, setRenderPage, resetSignUp } = useSignUpStore();
  const swiper = useRef<SwiperRef>(null);
  const breakpoint = useBreakpoint();

  const { contentRef } = usePageStore();

  // const isFirstTimeLogin = true; // todo api integration here

  useEffect(() => {
    if (swiper && swiper.current && swiper.current.swiper) {
      swiper.current.swiper.slideTo(renderPage);
    }
  }, [renderPage, swiper]);

  useEffect(() => {
    return () => {
      resetSignUp();
    };
  }, []);
  const scrollToTop = () => {
    if (contentRef && contentRef.current) {
      contentRef.current.scrollToTop(500);
    }
  };

  useEffect(() => {
    if (contentRef && contentRef.current) {
      scrollToTop();
    }
  }, [renderPage, contentRef]);

  return (
    <MNPageNavAnimation>
      <div className={`sign-up-page-content ${breakpoint}`}>
        <div className="mn-bg-pattern" />
        <div className="sign-up-container">
          <Swiper
            noSwipingSelector=".swiper-no-swiping"
            className="swiperSignUp"
            ref={swiper}
            noSwiping={true}
            allowTouchMove={false}
            onSlideChange={(slideIndex) =>
              setRenderPage(slideIndex.activeIndex)
            }
            slidesPerView={1}
            initialSlide={RENDER_PAGE.signUp}
          >
            <SiteLogo className="sign-up-logo" />
            <SwiperSlide className="slide" virtualIndex={RENDER_PAGE.signUp}>
              {renderPage === RENDER_PAGE.signUp && <SignUpForm />}
            </SwiperSlide>
            <SwiperSlide className="slide" virtualIndex={RENDER_PAGE.kppForm}>
              {renderPage === 1 && <KPPForm />}
            </SwiperSlide>
            <SwiperSlide className="slide" virtualIndex={RENDER_PAGE.summary}>
              {renderPage === 2 && <Summary />}
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default SignUp;
