import { Swiper, SwiperRef, SwiperSlide } from "swiper/react";

import "swiper/css";
import "../SignUp/SignUp.scss";
import { useEffect, useRef } from "react";

import { useBreakpoint } from "utils/global";
import { SiteLogo } from "assets";
import { RENDER_KPP_PAGE } from "./config";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import { useSignUpStore } from "../SignUp/useSignUpStore";
import KPPForm from "../SignUp/KPPForm/KPPForm";
import Summary from "../SignUp/Summary/Summary";
import { usePageStore } from "../../../stores/global/page";

const MemberKppSignUp = () => {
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
            initialSlide={RENDER_KPP_PAGE.kppForm}
          >
            <SiteLogo className="sign-up-logo" />
            <SwiperSlide className="slide" virtualIndex={RENDER_KPP_PAGE.kppForm}>
              {renderPage === 0 && <KPPForm />}
            </SwiperSlide>
            <SwiperSlide className="slide" virtualIndex={RENDER_KPP_PAGE.summary}>
              {renderPage === 1 && <Summary />}
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default MemberKppSignUp;
