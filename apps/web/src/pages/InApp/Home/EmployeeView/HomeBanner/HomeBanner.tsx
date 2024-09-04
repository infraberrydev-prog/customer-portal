import { IonImg } from "@ionic/react";
import "./HomeBanner.scss";

import desktopHomeBanner1 from "assets/banners/desktopHomeBanner1.png";
import desktopHomeBanner2 from "assets/banners/desktopHomeBanner2.png";
import mobileHomeBanner from "assets/banners/mobileHomeBanner.png";

import { useBreakpoint } from "utils/global";

const HomeBanner = () => {
  const breakpoint = useBreakpoint();

  return (
    <div className="home-banner">
      {breakpoint === "laptop" ? (
        <>
          <IonImg className="home-banner-img long" src={desktopHomeBanner1} />
          <IonImg className="home-banner-img short" src={desktopHomeBanner2} />
        </>
      ) : (
        <IonImg className="home-banner-img mobile" src={mobileHomeBanner} />
      )}
    </div>
  );
};

export default HomeBanner;
