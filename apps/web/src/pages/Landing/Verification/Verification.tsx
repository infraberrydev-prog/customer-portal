import "./Verification.scss";
import "swiper/css";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperClass, SwiperRef, SwiperSlide } from "swiper/react";
import { shallow } from "zustand/shallow";
import { useAuthStore } from "stores/global/auth";
import { useBreakpoint } from "utils/global";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { usePageStore } from "stores/global/page";
import { useUpdateActiveTab } from "utils/hooks/useSwiperHelpers";
import { useVerifyProfileStore } from "./store";
import { RENDER_PAGE } from "./config";
import ROUTES_URL from "routes/constants/routes";
import ConfirmIdentity from "./ConfirmIdentity/ConfirmIdentity";
import DetailsForm from "./DetailsForm/DetailsForm";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useScrollToTop } from "utils/hooks/useScrollToTop";

const Verification = () => {
  const { goTo } = useNavigateAnimation();
  const { contentRef } = usePageStore();
  const [authUser] = useAuthStore((store) => [store.authUser], shallow);
  const [renderPage, setRenderPage] = useVerifyProfileStore(
    (store) => [store.renderPage, store.setRenderPage],
    shallow
  );
  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(
    null
  );
  const swiper = useRef<SwiperRef>(null);
  const breakpoint = useBreakpoint();
  
  useUpdateActiveTab(swiperInstance, renderPage);
  useScrollToTop(contentRef, renderPage, false, 500);

  useEffect(() => {
    return () => {
      setRenderPage(RENDER_PAGE.verify);
    };
  }, []);

  useEffect(() => {
    if (authUser) {
      goTo(ROUTES_URL.home.index);
    }
  }, [authUser]);

  return (
    <MNPageNavAnimation>
      <div className={`verify-confirm-page-content ${breakpoint}`}>
        <div className="mn-bg-pattern" />
        <div className="verify-confirm-form-container mn-card secondary">
          <Swiper
            className="swiperVerifyConfirm"
            ref={swiper}
            noSwiping={true}
            allowTouchMove={false}
            slidesPerView={1}
            initialSlide={renderPage}
            onSwiper={(instance) => setSwiperInstance(instance)}
          >
            <SwiperSlide>
              {RENDER_PAGE.verify === renderPage && <DetailsForm />}
            </SwiperSlide>
            <SwiperSlide>
              {RENDER_PAGE.confirm === renderPage && <ConfirmIdentity />}
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default Verification;
