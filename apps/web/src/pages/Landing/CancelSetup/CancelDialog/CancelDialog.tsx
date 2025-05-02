import "./CancelDialog.scss";
import { IonLabel, IonIcon } from "@ionic/react";
import { alertCircleOutline } from "ionicons/icons";
import { MNButton } from "components/MNButton/MNButton";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";
import { useMNDialogStore } from "../../../../components/MNDialog/store";
import { shallow } from "zustand/shallow";
import { useMemberProfileSetupStore } from "../../MemberProfileSetup/store";
import { useVerifyProfileStore } from "../../Verification/store";

const CancelDialog = () => {
  const { goTo } = useNavigateAnimation();
  const { setIsOpen } = useMNDialogStore();
  const { clearInitialDetails } = useVerifyProfileStore();
  const { cleanUpSetup } = useMemberProfileSetupStore((store) => {
    return {
      cleanUpSetup: store.cleanUpSetup,
    };
  }, shallow);

  return (
    <div className="modal-cancel-content">
      <div className="alert-circle-background">
        <IonIcon
          icon={alertCircleOutline}
          className="alert-circle"
          color="warning"
          size="large"
        />
      </div>
      <div className="mn-flex column item-center">
        <IonLabel className="modal-cancel-header-title">
          Cancel Member Profile Setup
        </IonLabel>
        <IonLabel className="modal-cancel-header-description">
          You are about to cancel your Member Profile setup. <br />
          This action will restart the Member Profile setup process. <br />
          Are you sure you want to proceed?
        </IonLabel>
      </div>
      <div className="confirm-button">
        <MNButton
          className="cancel-btn"
          color="danger"
          onClick={() => {
            goTo(ROUTES_URL.account.verify);
            clearInitialDetails();
            cleanUpSetup();
            setIsOpen(false);
          }}
        >
          Yes, cancel Profile setup
        </MNButton>
        <MNButton
          fill="outline"
          color="primary"
          onClick={() => {
            setIsOpen(false);
          }}
        >
          No
        </MNButton>
      </div>
    </div>
  );
};

export default CancelDialog;
