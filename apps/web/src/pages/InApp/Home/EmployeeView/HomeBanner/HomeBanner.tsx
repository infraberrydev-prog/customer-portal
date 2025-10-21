// TODO: note all commented codes are related to KONSULTA uncomment it when needed
import { IonImg } from "@ionic/react";
// import { chevronForward } from "ionicons/icons";
import "./HomeBanner.scss";

import desktopHomeBanner1 from "assets/banners/desktopHomeBanner1.png";
// import desktopHomeBanner2 from "assets/banners/desktopHomeBanner2.png";
import mobileHomeBanner from "assets/banners/mobileHomeBanner.png";
// import smallHomeBanner2 from "assets/banners/smallHomeBanner2.png";
// import mobileGuestBanner from "assets/banners/mobileGuestBanner.png";
import desktopReferralBanner from "assets/banners/desktopReferralBanner.png";
import mobileReferralBanner from "assets/banners/mobileReferralBanner.png";
// import { MNButton } from "components/MNButton/MNButton";

import { useBreakpoint } from "utils/global";
import { useAppSettingsStore } from "../../../../../stores/global/appSettings";
import { isEmpty } from "lodash";
import { useState } from "react";
import { useAuthStore } from "stores/global/auth";

// import { PHILHEALTH_URL } from "../../config";

const HomeBanner = () => {
  const breakpoint = useBreakpoint();
  const { appSettings } = useAppSettingsStore();
  const [imgError, setImgError] = useState(false);
  const { isPayor } = useAuthStore();
console.log("is payor: ", isPayor);
  // console.log("imgError -- ", imgError);
  if (isPayor) {
    return (
      <div className={`home-banner ${breakpoint}`}>
        {breakpoint === "laptop" ? (
          <>
            <IonImg
              className={`home-banner-img ${imgError && "imgError"}`}
              onIonError={() => {
                setImgError(true);
              }}
              src={
                appSettings &&
                appSettings.profileSettings &&
                appSettings.profileSettings.webBannerUrl &&
                !isEmpty(appSettings.profileSettings.webBannerUrl)
                  ? appSettings.profileSettings.webBannerUrl
                  : desktopHomeBanner1
              }
            />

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
            <IonImg
              className={`home-banner-img mobile ${imgError && "imgError"}`}
              onIonError={() => {
                setImgError(true);
              }}
              src={
                appSettings &&
                appSettings.profileSettings &&
                appSettings.profileSettings.mobileBannerUrl &&
                !isEmpty(appSettings.profileSettings.mobileBannerUrl)
                  ? appSettings.profileSettings.mobileBannerUrl
                  : mobileHomeBanner
              }
            />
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
  } else {
    return (
      <div className={`home-banner slider ${breakpoint}`}>
        {breakpoint === "laptop" ? (
          <div className="slider-container">
            <IonImg
              className={`home-banner-img slider ${imgError && "imgError"}`}
              onIonError={() => {
                setImgError(true);
              }}
              src={desktopReferralBanner}
            />
            <IonImg
              className={`home-banner-img slider ${imgError && "imgError"}`}
              onIonError={() => {
                setImgError(true);
              }}
              src={
                appSettings &&
                appSettings.profileSettings &&
                appSettings.profileSettings.mobileBannerUrl &&
                !isEmpty(appSettings.profileSettings.mobileBannerUrl)
                  ? appSettings.profileSettings.mobileBannerUrl
                  : desktopHomeBanner1
              }
            />
            <IonImg
              className={`home-banner-img slider ${imgError && "imgError"}`}
              onIonError={() => {
                setImgError(true);
              }}
              src={desktopReferralBanner}
            />
          </div>
        ):(
          <div className="slider-container">
            <IonImg
              className={`home-banner-img slider ${imgError && "imgError"}`}
              onIonError={() => {
                setImgError(true);
              }}
              src={mobileReferralBanner}
            />
            <IonImg
              className={`home-banner-img slider mobile ${imgError && "imgError"}`}
              onIonError={() => {
                setImgError(true);
              }}
              src={
                appSettings &&
                appSettings.profileSettings &&
                appSettings.profileSettings.mobileBannerUrl &&
                !isEmpty(appSettings.profileSettings.mobileBannerUrl)
                  ? appSettings.profileSettings.mobileBannerUrl
                  : mobileHomeBanner
              }
            />
            <IonImg
              className={`home-banner-img slider ${imgError && "imgError"}`}
              onIonError={() => {
                setImgError(true);
              }}
              src={mobileReferralBanner}
            />
          </div>
        )}
      </div>
    );
  }
};

export default HomeBanner;
