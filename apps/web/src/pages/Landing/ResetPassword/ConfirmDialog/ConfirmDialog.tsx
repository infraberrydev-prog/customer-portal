import { IonLabel } from "@ionic/react";
import { memo, useEffect } from "react";
import "./ConfirmDialog.scss";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";
import { useBreakpoint } from "utils/global";
import { SuccessGreenCircleCheck } from "assets/index";
import { useCleanUpUser } from "utils/hooks/useCleanUpUser";

const ConfirmDialog = () => {
  const { hideDialog, setCustomDialogDismiss } = useMNDialogStore();
  const { goTo } = useNavigateAnimation();
  const breakpoint = useBreakpoint();
  const cleanUpUser = useCleanUpUser();

  const handleBackToLogin = () => {
    cleanUpUser();
    hideDialog();
    goTo(ROUTES_URL.logIn);
  };

  useEffect(() => {
    setCustomDialogDismiss(() => {
      cleanUpUser();
    });
  }, []);

  return (
    <div className={`confirm-password-dialog ${breakpoint}`}>
      <div className="confirm-pwd-icon">
        <SuccessGreenCircleCheck />
      </div>
      <div className="confirm-password-ctnr">
        <IonLabel className="confirm-password-title">Password Set</IonLabel>
        <IonLabel className="confirm-password-text">
          You may now login using your newly setup password.
        </IonLabel>
      </div>

      <div className="confirm-password-action-btns">
        <MNButton color="primary" onClick={handleBackToLogin}>
          Back to Login
        </MNButton>
      </div>
    </div>
  );
};

export default memo(ConfirmDialog);
