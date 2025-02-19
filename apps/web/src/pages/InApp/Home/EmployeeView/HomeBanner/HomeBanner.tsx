import { IonImg } from "@ionic/react";
import "./HomeBanner.scss";

import desktopHomeBanner1 from "assets/banners/desktopHomeBanner1.png";
// import desktopHomeBanner2 from "assets/banners/desktopHomeBanner2.png";
import mobileHomeBanner from "assets/banners/mobileHomeBanner.png";
import smallHomeBanner2 from "assets/banners/smallHomeBanner2.png";
import mobileGuestBanner from "assets/banners/mobileGuestBanner.png";

import { useBreakpoint } from "utils/global";

const HomeBanner = () => {
  const breakpoint = useBreakpoint();

  return (
    <div className={`home-banner ${breakpoint}`}>
      {breakpoint === "laptop" ? (
        <>
          <IonImg className="home-banner-img long" src={desktopHomeBanner1} />
          <IonImg className="home-banner-img short" src={smallHomeBanner2} />
        </>
      ) : (
        <>
          <IonImg className="home-banner-img mobile" src={mobileHomeBanner} />
          <IonImg className="home-banner-img mobile" src={mobileGuestBanner} />
        </>
      )}
    </div>
  );
};

export default HomeBanner;
