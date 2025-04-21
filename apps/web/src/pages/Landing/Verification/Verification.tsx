import { Swiper, SwiperRef, SwiperSlide } from "swiper/react";

import "swiper/css";
import "./Verification.scss";
import { useEffect, useRef } from "react";

import { useBreakpoint } from "utils/global";
import { SiteLogo } from "assets";
// import { RENDER_PAGE } from "./config";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import ROUTES_URL from "routes/constants/routes";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useAuthStore } from "stores/global/auth";
import { shallow } from "zustand/shallow";

const Verification = () => {
  // const { showDialog } = useMNDialogStore();
  const { goTo } = useNavigateAnimation();
  const swiper = useRef<SwiperRef>(null);
  const breakpoint = useBreakpoint();
  // const isFirstTimeLogin = true; // todo api integration here
  const [authUser] = useAuthStore((store) => [store.authUser], shallow);

  // useEffect(() => {
  //   if (swiper && swiper.current && swiper.current.swiper) {
  //     swiper.current.swiper.slideTo(renderPage);
  //   }
  // }, [renderPage, swiper]);

  // useEffect(() => {
  //   return () => {
  //     setRenderPage(RENDER_PAGE.login);
  //   };
  // }, []);

  useEffect(() => {
    if (authUser) {
      goTo(ROUTES_URL.home.index);
    }
  }, [authUser]);

  return (
    <MNPageNavAnimation>
      <div className={`verify-confirm-page-content ${breakpoint}`}>
        <div className="mn-bg-pattern" />
        <div className="verify-confirm-form-container">
          <Swiper
            className="swiperVerifyConfirm"
            ref={swiper}
            autoHeight={true}
            height={100}
            noSwiping={true}
            allowTouchMove={false}
            slidesPerView={1}
            // initialSlide={renderPage}
          >
            <SiteLogo className="verify-confirm-form-logo" />
            <SwiperSlide>
              <div>VERIFY FORM SCREEN HERE</div>
            </SwiperSlide>
            <SwiperSlide>
              <div>CONFIRM SCREEN HERE</div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default Verification;
