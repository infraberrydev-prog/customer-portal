import { FC, MutableRefObject } from "react";
import { createBreakpoint } from "react-use";

import "./Header.scss";
import ROUTES_URL from "routes/constants/routes";
import MobileHeader from "./Mobile/Header";
import { HeaderLogo } from "../../../assets";
import DropdownButton from "./DropdownButton/DropdownButton";
import { useSubdomainValidator } from "utils/hooks/useSubdomainValidator";
import { useAppSettingsStore } from "stores/global/appSettings";
import { IonImg } from "@ionic/react";
import { isEmpty } from "lodash";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import { DEMO_LOGO, IS_DEMO, IS_DEMO_NO_CODE } from "types/Global/constants";

const useBreakpoint = createBreakpoint({
  mobile: 350,
  laptop: 1024,
  tablet: 768,
});

interface iHeader {
  // note in ionic-react needs to add ref to handle scroll
  pageRef: MutableRefObject<HTMLIonContentElement>;
  hideItems?: boolean;
}

const Header: FC<iHeader> = ({ pageRef, hideItems }) => {
  const breakpoint = useBreakpoint();
  const isMobileandTablet = breakpoint === "mobile" || breakpoint === "tablet";
  const { validSubDomain } = useSubdomainValidator();
  const { appSettings } = useAppSettingsStore();
  const { isOona } = useSubdomainStore();

  return isMobileandTablet ? (
    <MobileHeader hideItems={hideItems} />
  ) : (
    <div className={`landing-header stickyHeader`}>
      <div
        className="logo-container"
        // onClick={() => {
        //   window.location.href = ROUTES_URL.landing.index;
        // }}
      >
        {appSettings &&
        appSettings.profileSettings &&
        appSettings.profileSettings.logoUrl &&
        !isEmpty(appSettings.profileSettings.logoUrl) ? (
          <IonImg
            className={`app-settings-logo ${IS_DEMO ? "demo" : ""}`}
            src={
              IS_DEMO_NO_CODE ? DEMO_LOGO : appSettings.profileSettings.logoUrl
            }
          />
        ) : (
          !isOona && <HeaderLogo />
        )}
      </div>
      {!hideItems && !validSubDomain && (
        <nav className="landing-nav">
          <ul className="landing-nav-list">
            <li className="landing-nav-item">
              <a
                onClick={() => {
                  window.location.href = ROUTES_URL.landing.index;
                }}
                className={`landing-nav-link primary`}
              >
                Home
              </a>
            </li>
            <li className="landing-nav-item">
              <a
                onClick={() => {
                  window.location.href = ROUTES_URL.landing.ourStory;
                }}
                className={`landing-nav-link primary`}
              >
                Our Story
              </a>
            </li>
            <li className="landing-nav-item">
              <a
                onClick={() => {
                  window.location.href = ROUTES_URL.landing.healthContent;
                }}
                className={`landing-nav-link primary`}
              >
                Health Content
              </a>
            </li>
            <li className="landing-nav-item">
              <a
                onClick={() => {
                  window.location.href = ROUTES_URL.landing.contactUs;
                }}
                className={`landing-nav-link primary`}
              >
                Contact Us
              </a>
            </li>
          </ul>
          <DropdownButton
            items={[
              {
                text: "Be a Merchant",
                handleOnClick: () => {
                  window.location.href = ROUTES_URL.landing.merchant;
                },
              },
              {
                text: "Be a Customer",
                handleOnClick: () => {
                  window.location.href = ROUTES_URL.landing.customer;
                },
              },
              {
                text: "Beneficiaries",
                handleOnClick: () => {
                  window.location.href = ROUTES_URL.landing.beneficiaries;
                },
              },
            ]}
            btnLabel="Be Our Partner"
            btnStyles="be-partner-btn dark"
            pageRef={pageRef}
          />
        </nav>
      )}
    </div>
  );
};

export default Header;
