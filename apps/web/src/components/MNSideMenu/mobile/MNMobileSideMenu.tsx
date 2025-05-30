import { memo } from "react";

import "./MNMobileSideMenu.scss";
import { HeaderLogo } from "../../../assets";
import { IonButton, IonContent, IonImg, IonLabel, IonMenu } from "@ionic/react";
import { useLocation } from "react-router-dom";
import { useNavigateAnimation } from "../../../utils/hooks/useNavigateAnimation";
import { useMNSideMenuStore } from "../store";
import { menuController } from "@ionic/core/components";
import * as pjson from "../../../../package.json";
import { useAppSettingsStore } from "../../../stores/global/appSettings";
import { isEmpty } from "lodash";

const MNMobileSideMenu = () => {
  const { sideMenuItems } = useMNSideMenuStore();
  const location = useLocation();
  const { goTo } = useNavigateAnimation();
  const { appSettings } = useAppSettingsStore();
  const handleCloseMenu = async () => {
    await menuController.close("mnMobileMenu");
  };

  return (
    <IonMenu
      menuId="mnMobileMenu"
      contentId="main-content"
      className="mn-mobile-side-menu ion-no-padding ion-no-margin"
    >
      <IonContent className="mn-mobile-menu-content ion-no-padding ion-no-margin">
        <div className="mn-mobile-sidemenu-ctnr">
          <div className="mn-mobile-sidemenu-logo">
            {appSettings &&
            appSettings.profileSettings &&
            appSettings.profileSettings.logoUrl &&
            !isEmpty(appSettings.profileSettings.logoUrl) ? (
              <IonImg
                className="app-settings-logo"
                src={appSettings.profileSettings.logoUrl}
              />
            ) : (
              <HeaderLogo />
            )}
          </div>
          <div className="nav-items">
            {sideMenuItems.map((navItem, index) => {
              if (navItem.hidden) {
                return <></>;
              }

              return (
                <IonButton
                  mode="ios"
                  key={`nav_${index}`}
                  disabled={navItem.disabled} // todo: remove this or implement proper rbac once API is ready
                  className={`nav-item-btn ${
                    location.pathname === navItem.url && "active"
                  } ion-no-margin ion-no-padding`}
                  onClick={() => {
                    goTo(navItem.url, location.pathname);
                    handleCloseMenu();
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
      </IonContent>
    </IonMenu>
  );
};

export default memo(MNMobileSideMenu);
