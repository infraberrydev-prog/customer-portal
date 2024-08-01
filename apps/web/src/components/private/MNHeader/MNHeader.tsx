import { MutableRefObject } from "react";
import "./MNHeader.scss";
import MNSytemTray from "../../MNSytemTray/MNSytemTray";
import { IonIcon } from "@ionic/react";
import { logOutOutline, personOutline } from "ionicons/icons";
import ROUTES_URL from "../../../routes/constants/routes";
import { useNavigateAnimation } from "../../../utils/hooks/useNavigateAnimation";
import { useMNDialogStore } from "../../MNDialog/store";
import LogOutDialog from "./LogOutDialog/LogOutDialog";
import MNWallet from "../../MNWallet/MNWallet";

const MNHeader = ({
  pageRef,
}: {
  pageRef: MutableRefObject<HTMLDivElement | null>;
}) => {
  const { goTo } = useNavigateAnimation();
  const { showDialog } = useMNDialogStore();
  return (
    <nav className="mn-private-nav">
      <div className="mn-private-contents">
        <MNWallet />
        <MNSytemTray
          pageRef={pageRef}
          dropdownItems={[
            {
              icon: <IonIcon src={personOutline} />,
              text: "Profile",
              handleOnClick: () => {
                goTo(ROUTES_URL.profile.index, -1);
              },
            },
            {
              icon: <IonIcon src={logOutOutline} />,
              text: "Log Out",
              handleOnClick: () => {
                showDialog({ dialogComponent: <LogOutDialog /> });
              },
            },
          ]}
        />
      </div>

    </nav>
  );
};

export default MNHeader;
