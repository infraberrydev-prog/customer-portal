import { memo } from "react";

import "./MNSideMenu.scss";
import { useBreakpoint } from "../../utils/global";
import {
  HeartIcon,
  ProductsIcon,
  SiteLogo,
  HomeIcon,
  WalletIcon,
} from "../../assets";
import { IonButton, IonLabel } from "@ionic/react";
import { useLocation } from "react-router-dom";
import ROUTES_URL from "../../routes/constants/routes";
import { useNavigateAnimation } from "../../utils/hooks/useNavigateAnimation";

const NAV_ITEMS = [
  {
    url: ROUTES_URL.home.index,
    text: "Home",
    icon: <HomeIcon />,
  },
  {
    url: ROUTES_URL.healthCredits.index,
    text: "Health Credits",
    icon: <WalletIcon />,
  },
  { url: ROUTES_URL.healthGoals.index, text: "Health Goals", icon: <HeartIcon /> },
  { url: ROUTES_URL.products.index, text: "Products", icon: <ProductsIcon /> },
];

const MNSideMenu = () => {
  const breakpoint = useBreakpoint();
  const location = useLocation();
  const { goTo } = useNavigateAnimation();

  return breakpoint === "laptop" ? (
    <div className="mn-sidemenu">
      <div className="mn-sidemenu-ctnr">
        <SiteLogo />
        <div className="nav-items">
          {NAV_ITEMS.map((navItem, index) => {
            return (
              <IonButton
                mode="ios"
                key={`nav_${index}`}
                className={`nav-item-btn ${
                  location.pathname === navItem.url && "active"
                } ion-no-margin ion-no-padding`}
                onClick={() => {
                  goTo(navItem.url, -1);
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
        {/* <div className="mni-tag">{`PayLink Version ${pjson.version}`}</div> */}
      </div>
    </div>
  ) : (
    <>mobile header</>
  );
};

export default memo(MNSideMenu);
