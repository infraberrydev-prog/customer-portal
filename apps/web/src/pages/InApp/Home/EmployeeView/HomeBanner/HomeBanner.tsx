// TODO: note all commented codes are related to KONSULTA uncomment it when needed
import { IonImg } from "@ionic/react";
// import { chevronForward } from "ionicons/icons";
import "./HomeBanner.scss";

import desktopHomeBanner1 from "assets/banners/desktopHomeBanner1.png";
// import desktopHomeBanner2 from "assets/banners/desktopHomeBanner2.png";
import mobileHomeBanner from "assets/banners/mobileHomeBanner.png";
// import smallHomeBanner2 from "assets/banners/smallHomeBanner2.png";
// import mobileGuestBanner from "assets/banners/mobileGuestBanner.png";

// import { MNButton } from "components/MNButton/MNButton";

import { useBreakpoint } from "utils/global";

// import { PHILHEALTH_URL } from "../../config";

const HomeBanner = () => {
  const breakpoint = useBreakpoint();
  return (
    <div className={`home-banner ${breakpoint}`}>
      {breakpoint === "laptop" ? (
        <>
          <IonImg className="home-banner-img" src={desktopHomeBanner1} />

          {/* <div className="hb-banner-cntr">
            <IonImg className="home-banner-img" src={smallHomeBanner2} />
            <MNButton
              fill="outline"
              className="learn-konsulta-btn"
              onClick={() => {
                window.open(PHILHEALTH_URL, "_blank");
              }}
              children={
                <>
                  Learn more about Konsulta &nbsp;
                  <IonIcon src={chevronForward} />
                </>
              }
            />
          </div> */}
        </>
      ) : (
        <>
          <IonImg className="home-banner-img mobile" src={mobileHomeBanner} />
          {/* <div className="hb-banner-cntr">
            <IonImg
              className="home-banner-img mobile"
              src={mobileGuestBanner}
            />
            <MNButton
              fill="outline"
              className="learn-konsulta-btn"
              onClick={() => {
                window.open(PHILHEALTH_URL, "_blank");
              }}
              children={
                <>
                  Learn more about Konsulta &nbsp;
                  <IonIcon src={chevronForward} />
                </>
              }
            />
          </div> */}
        </>
      )}
    </div>
  );
};

export default HomeBanner;
