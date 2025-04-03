import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import "./SaveChangesDialog.scss";
import { InfoYellowCircleIcon } from "assets";
import { IonLabel } from "@ionic/react";

interface SaveChangesDialogProps {
  onConfirm?: () => void;
}

const SaveChangesDialog: React.FC<SaveChangesDialogProps> = ({
  onConfirm,
}) => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();

  const proceedToSave = async () => {
    onConfirm && onConfirm();
  };

  return (
    <div className={`save-changes-id-dialog ${breakpoint}`}>
      <div className="mn-flex column gap-8 item-center">
        <InfoYellowCircleIcon className="warning-icon" />
        <IonLabel className="mn-content-title warning">Save Changes?</IonLabel>
      </div>
      <div>Do you want to save your changes before closing?</div>

      <div className="consent-action-btns">
        <MNButton fill="outline" color="primary" onClick={hideDialog}>
          Cancel
        </MNButton>
        <MNButton
          className="mn-save-changes-id-btn"
          isFormComponent
          onClick={proceedToSave}
        >
          Save
        </MNButton>
      </div>
    </div>
  );
};

export default SaveChangesDialog;
