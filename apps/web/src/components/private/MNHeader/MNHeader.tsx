import { MutableRefObject } from "react";
import "./MNHeader.scss";
import MNSytemTray from "../../MNSytemTray/MNSytemTray";
import { IonIcon, IonMenuToggle } from "@ionic/react";
import { logOutOutline, menu, personOutline } from "ionicons/icons";
import ROUTES_URL from "../../../routes/constants/routes";
import { useNavigateAnimation } from "../../../utils/hooks/useNavigateAnimation";
import { useMNDialogStore } from "../../MNDialog/store";
import LogOutDialog from "./LogOutDialog/LogOutDialog";
// import MNWallet from "../../MNWallet/MNWallet";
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

  const headerDropdownItems = [
    {
      icon: <IonIcon src={personOutline} />,
      text: "Profile",
      handleOnClick: () => {
        goTo(ROUTES_URL.profile.index, location.pathname);
      },
    },
  ];

  return (
    <nav className={`mn-private-nav employee ${breakpoint}`}>
      <div className="mn-private-contents">
        {isMobile && (
          <IonMenuToggle>
            <button className="mn-menu-btn">
              <IonIcon className="mn-menu-icon" src={menu} color={"medium"} />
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
