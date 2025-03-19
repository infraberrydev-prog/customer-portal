import { MutableRefObject, useMemo } from "react";
import "./MNHeader.scss";
import MNSytemTray from "../../MNSytemTray/MNSytemTray";
import { IonIcon, IonMenuToggle } from "@ionic/react";
import {
  businessOutline,
  logOutOutline,
  menu,
  personOutline,
  sync,
} from "ionicons/icons";
import ROUTES_URL from "../../../routes/constants/routes";
import { useNavigateAnimation } from "../../../utils/hooks/useNavigateAnimation";
import { useMNDialogStore } from "../../MNDialog/store";
import LogOutDialog from "./LogOutDialog/LogOutDialog";
// import MNWallet from "../../MNWallet/MNWallet";
import { PAGE_VIEW_CONFIG } from "../../../types/Global/constants";
import { compact } from "lodash";
import { useAuthStore } from "../../../stores/global/auth";
import { useBreakpoint } from "../../../utils/global";

const MNHeader = ({
  pageRef,
}: {
  pageRef: MutableRefObject<HTMLDivElement | null>;
}) => {
  const { goTo } = useNavigateAnimation();
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";
  const { showDialog } = useMNDialogStore();
  const { pageView, setPageView } = useAuthStore();
  const isHrRole = true; // todo: API Integration for HR/Employee Roles
  const headerDropdownItems = useMemo(() => {
    return compact(
      pageView === "employee"
        ? [
            {
              icon: <IonIcon src={personOutline} />,
              text: "Profile",
              handleOnClick: () => {
                goTo(ROUTES_URL.profile.index, location.pathname);
              },
            },
            isHrRole && {
              icon: <IonIcon src={sync} />,
              text: "Switch to Organization View",
              // hidden: true,
              handleOnClick: () => {
                setPageView(PAGE_VIEW_CONFIG.hr);
                goTo(ROUTES_URL.home.index, location.pathname);
              },
            },
          ]
        : [
            {
              icon: <IonIcon src={personOutline} />,
              text: "Profile",
              handleOnClick: () => {
                goTo(ROUTES_URL.profile.index, location.pathname);
              },
            },
            {
              icon: <IonIcon src={businessOutline} />,
              text: "Organization Profile",
              handleOnClick: () => {
                goTo(ROUTES_URL.companyProfile.index, location.pathname);
              },
            },
            {
              icon: <IonIcon src={sync} />,
              text: "Switch to Member View",
              handleOnClick: () => {
                setPageView(PAGE_VIEW_CONFIG.employee);
                goTo(ROUTES_URL.memberManagement.index, location.pathname);
              },
            },
          ]
    );
  }, [pageView, isHrRole]);

  return (
    <nav className={`mn-private-nav ${pageView} ${breakpoint}`}>
      <div className="mn-private-contents">
        {isMobile && (
          <IonMenuToggle>
            <button className="mn-menu-btn">
              <IonIcon
                className="mn-menu-icon"
                src={menu}
                color={pageView === "employee" ? "medium" : "light"}
              />
            </button>
          </IonMenuToggle>
        )}
        <div className="mn-wallet-tray">
          {/* <MNWallet /> temporary remove wallet */}
          <MNSytemTray
            pageRef={pageRef}
            dropdownItems={[
              ...headerDropdownItems,
              {
                icon: <IonIcon src={logOutOutline} />,
                text: "Log Out",
                handleOnClick: () => {
                  showDialog({ 
                    dialogComponent: <LogOutDialog />, 
                    hideCloseBtn: true,
                  });
                },
              },
            ]}
          />
        </div>
      </div>
    </nav>
  );
};

export default MNHeader;
