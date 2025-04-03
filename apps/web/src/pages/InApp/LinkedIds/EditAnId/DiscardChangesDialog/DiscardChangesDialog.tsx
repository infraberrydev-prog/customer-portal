import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import "./DiscardChangesDialog.scss";
import { InfoYellowCircleIcon } from "assets";
import { IonLabel } from "@ionic/react";

interface DiscardChangesDialogProps {
  onConfirm?: () => void;
  onCancel?: () => void;
}

const DiscardChangesDialog: React.FC<DiscardChangesDialogProps> = ({
  onConfirm,
  onCancel,
}) => {
  const breakpoint = useBreakpoint();

  const proceedToRemoval = async () => {
    onConfirm && onConfirm();
  };

  return (
    <div className={`discard-id-dialog ${breakpoint}`}>
      <div className="mn-flex column gap-8 item-center">
        <InfoYellowCircleIcon className="warning-icon" />
        <IonLabel className="mn-content-title warning">
          Discard Changes?
        </IonLabel>
      </div>
      <div>
        The edited data has not been saved yet.
        <br />
        Are you sure you want to exit?
      </div>

      <div className="consent-action-btns">
        <MNButton fill="outline" color="primary" onClick={onCancel}>
          Cancel
        </MNButton>
        <MNButton
          className="mn-discard-id-btn"
          isFormComponent
          onClick={proceedToRemoval}
        >
          Yes, exit
        </MNButton>
      </div>
    </div>
  );
};

export default DiscardChangesDialog;
