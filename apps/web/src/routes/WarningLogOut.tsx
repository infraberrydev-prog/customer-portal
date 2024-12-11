import { IonIcon, IonLabel } from "@ionic/react";
import { warningOutline } from "ionicons/icons";
import { MNButton } from "../components/MNButton/MNButton";
import { useMNDialogStore } from "../components/MNDialog/store";
import { useEffect } from "react";
import { useAuthStore } from "../stores/global/auth";
import { shallow } from "zustand/shallow";
import { useNavigateAnimation } from "../utils/hooks/useNavigateAnimation";
import ROUTES_URL from "./constants/routes";

const WarningLogOut = () => {
  const { setCustomDialogDismiss, hideDialog } = useMNDialogStore();
  const [cleanUpAuth] = useAuthStore(
    (store) => [store.cleanUpAuth, store.authUser],
    shallow
  );

  const { goTo } = useNavigateAnimation();

  useEffect(() => {
    setCustomDialogDismiss(() => {
      cleanUpAuth();
      useAuthStore.persist.clearStorage();
      localStorage.removeItem("authUser");
      localStorage.clear();
    });
  }, []);

  return (
    <div className="mn-flex column gap-16 mn-warning-dialog item-center">
      <div className="mn-flex column gap-8 item-center">
        <IonIcon className="warning-icon" src={warningOutline} />
        <IonLabel className="mn-content-title warning">
          Session Expired
        </IonLabel>
      </div>
      <IonLabel className="">
        Your session has expired due to inactivity or token expiration. You are
        being logged out for security purposes.
      </IonLabel>
      <MNButton
        onClick={() => {
          cleanUpAuth();
          useAuthStore.persist.clearStorage();
          localStorage.removeItem("authUser");
          localStorage.clear();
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
