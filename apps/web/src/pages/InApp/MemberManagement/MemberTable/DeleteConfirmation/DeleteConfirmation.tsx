import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import "./DeleteConfirmation.scss";
import { InfoYellowCircleIcon } from "assets";
import { IonLabel } from "@ionic/react";

interface DeleteConfirmationProps {
  onConfirm?: () => void;
}

const DeleteConfirmation: React.FC<DeleteConfirmationProps> = ({
  onConfirm,
}) => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();

  const handleConfirmDelete = async () => {
    if (onConfirm) onConfirm();
  };

  return (
    <div className={`mm-delete-dialog ${breakpoint}`}>
      <div className="mn-flex column gap-8 item-center">
        <InfoYellowCircleIcon className="warning-icon" />
        <IonLabel className="mn-content-title warning">
          Delete Member(s)
        </IonLabel>
        <div className="mm-delete-msg">
          Deleting the selected row(s) is permanent and cannot be undone. Are
          you sure you want to continue?
        </div>
        <div className="consent-action-btns">
          <MNButton
            fill="outline"
            color="primary"
            onClick={hideDialog}
            className="mm-btn"
          >
            Cancel
          </MNButton>
          <MNButton
            className="mm-btn delete"
            isFormComponent
            onClick={handleConfirmDelete}
          >
            Yes, delete
          </MNButton>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmation;
