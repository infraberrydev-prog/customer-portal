import { IonLabel } from "@ionic/react";
import { InfoYellowCircleIcon } from "assets";

import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { useBreakpoint } from "utils/global";

import "./CancelConfirmationDialog.scss";

interface CancelConfirmationDialog {
  onConfirm?: () => void;
}

const CancelConfirmationDialog: React.FC<CancelConfirmationDialog> = ({
  onConfirm,
}) => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();

  const proceedToRemoval = async () => {
    onConfirm && onConfirm();
  };

  return (
    <div className={`cancel-confirm-dialog ${breakpoint}`}>
      <div className="mn-flex column gap-12 item-center">
        <InfoYellowCircleIcon className="warning-icon" />

        <div className="mn-flex column gap-8">
          <IonLabel className="mn-content-title warning">
            Cancel Transaction?
          </IonLabel>
          <div>
            Are you sure you want to cancel this transaction? This action cannot
            be undone.
          </div>
        </div>
      </div>

      <div className="mn-flex row gap-16">
        <MNButton fill="outline" color="primary" onClick={hideDialog}>
          No
        </MNButton>
        <MNButton
          className="mn-file-removal-btn"
          isFormComponent
          onClick={proceedToRemoval}
        >
          Yes, cancel
        </MNButton>
      </div>
    </div>
  );
};

export default CancelConfirmationDialog;
