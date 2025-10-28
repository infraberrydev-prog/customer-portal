import "./HomeSlides.scss";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { IonImg } from "@ionic/react";
import desktopHomeBanner1 from "assets/banners/desktopHomeBanner1.png";
import mobileHomeBanner from "assets/banners/mobileHomeBanner.png";
import desktopReferralBanner from "assets/banners/desktopReferralBanner.png";
import mobileReferralBanner from "assets/banners/mobileReferralBanner.png";
import { useBreakpoint } from "utils/global";
// import { useNavigate } from "react-router-dom";
// import ROUTES_URL from "routes/constants/routes";

const HomeSlides = () => {
  const breakpoint = useBreakpoint();
  // const navigate = useNavigate();
  const homeBanner = breakpoint === "laptop" ? desktopHomeBanner1 : mobileHomeBanner;
  const referralBanner = breakpoint === "laptop" ? desktopReferralBanner : mobileReferralBanner;

  return (
    <div className={`bg-slider-container ${breakpoint}`}>
      <Swiper
        pagination={{
          dynamicBullets: true,
          clickable: true,
        }}
        modules={[Autoplay, Pagination]}
        className={`home-swiper ${breakpoint}`}
        slidesPerView="auto"
      >
        <SwiperSlide>
          <div className="img-content-column">
            <IonImg className={`img-content ${breakpoint}`} src={referralBanner}></IonImg>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="img-content-column">
            <IonImg className={`img-content ${breakpoint}`} src={homeBanner}></IonImg>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default HomeSlides;
