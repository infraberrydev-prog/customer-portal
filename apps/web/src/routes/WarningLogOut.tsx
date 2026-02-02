import { IonLabel } from "@ionic/react";
import { MNButton } from "../components/MNButton/MNButton";
import { useMNDialogStore } from "../components/MNDialog/store";
import { useEffect } from "react";
import { useNavigateAnimation } from "../utils/hooks/useNavigateAnimation";
import ROUTES_URL from "./constants/routes";
import { InfoYellowCircleIcon } from "../assets";
import { useCleanUpUser } from "utils/hooks/useCleanUpUser";

export const sessionTimeOut = {
  title: "Session Timed Out",
  label:
    "Your session has ended automatically due to inactivity. Please log in again.",
};

const WarningLogOut = ({
  title = "Session Expired",
  label = "For your security, your session has ended automatically. Please log in again to continue.",
}: {
  title?: string;
  label?: string;
}) => {
  const { setCustomDialogDismiss, hideDialog } = useMNDialogStore();
  const cleanUpUser = useCleanUpUser();

  const { goTo } = useNavigateAnimation();

  useEffect(() => {
    setCustomDialogDismiss(() => {
      cleanUpUser();
    });
  }, []);

  return (
    <div className="mn-flex column gap-16 mn-warning-dialog item-center">
      <div className="mn-flex column gap-8 item-center">
        <InfoYellowCircleIcon className="warning-icon" />
        <IonLabel className="mn-content-title warning"> {title} </IonLabel>
      </div>
      <IonLabel className=""> {label} </IonLabel>
      <MNButton
        onClick={() => {
          cleanUpUser();
          hideDialog();
          goTo(ROUTES_URL.logIn, -1);
        }}
      >
        Back to Log In
      </MNButton>
    </div>
  );
};

export default WarningLogOut;
