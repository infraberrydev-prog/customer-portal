import { IonImg } from "@ionic/react";
import "./GuestBanner.scss";

import desktopGuestBanner from "assets/banners/desktopGuestBanner.png";
import mobileGuestBanner from "assets/banners/mobileGuestBanner.png";

import { useBreakpoint } from "utils/global";

const GuestBanner = () => {
  const breakpoint = useBreakpoint();

  return (
    <div className="guest-banner">
      {breakpoint === "laptop" ? (
        <IonImg className="guest-banner-img long" src={desktopGuestBanner} />
      ) : (
        <IonImg className="guest-banner-img mobile" src={mobileGuestBanner} />
      )}
    </div>
  );
};

export default GuestBanner;
