import React, { memo } from "react";

import "./MNSideMenu.scss";
import { useBreakpoint } from "../../utils/global";
import { HeaderLogo } from "../../assets";
import { IonButton, IonImg, IonLabel } from "@ionic/react";
import { useLocation } from "react-router-dom";
import { useNavigateAnimation } from "../../utils/hooks/useNavigateAnimation";
import { useMNSideMenuStore } from "./store";
import * as pjson from "../../../package.json";
import { useAppSettingsStore } from "../../stores/global/appSettings";
import { isEmpty } from "lodash";
import { DEMO_LOGO, IS_DEMO_NO_CODE } from "types/Global/constants";

const MNSideMenu = () => {
  const { sideMenuItems } = useMNSideMenuStore();
  const breakpoint = useBreakpoint();
  const { appSettings } = useAppSettingsStore();
  const location = useLocation();
  const { goTo } = useNavigateAnimation();
  // const appEnv = import.meta.env.VITE_APP_MODE;
  // console.log("appEnv --- ", appEnv);
  return breakpoint === "laptop" ? (
    <div className="mn-sidemenu">
      <div className="mn-sidemenu-ctnr">
        <div className="mn-sidemenu-logo-ctnr">
          <div className="mn-sidemenu-logo">
            {appSettings &&
            appSettings.profileSettings &&
            appSettings.profileSettings.logoUrl &&
            !isEmpty(appSettings.profileSettings.logoUrl) ? (
              <IonImg
                className="app-settings-logo"
                src={
                  IS_DEMO_NO_CODE
                    ? DEMO_LOGO
                    : appSettings.profileSettings.logoUrl
                }
              />
            ) : (
              <HeaderLogo />
            )}
          </div>
        </div>

        <div className="nav-items">
          {sideMenuItems.map((navItem, index) => {
            // remove menu from view
            if (navItem.hidden) {
              return <React.Fragment key={`nav_${index}`}></React.Fragment>;
            }

            return (
              <IonButton
                mode="ios"
                key={`nav_${index}`}
                disabled={navItem.disabled} // todo: remove this or implement proper rbac once API is ready
                className={`nav-item-btn ${
                  location.pathname.indexOf(navItem.url) >= 0 && "active"
                } ion-no-margin ion-no-padding`}
                onClick={() => {
                  goTo(navItem.url, location.pathname);
                }}
              >
                <div className="btn-contents">
                  <div className="nav-icon-ctnr"> {navItem.icon}</div>
                  <IonLabel> {navItem.text}</IonLabel>
                </div>
              </IonButton>
            );
          })}
        </div>
        <div className="mni-tag">
          <div>Powered by Medilink Network Inc.</div>
          <div className="side-footer-bullet" />
          <div>{`Version ${pjson.version}`}</div>
        </div>
      </div>
    </div>
  ) : (
    <></> // use MNMobileSideMenu ionic needs the IonMenu to be on top same level with IonPage
  );
};

export default memo(MNSideMenu);
