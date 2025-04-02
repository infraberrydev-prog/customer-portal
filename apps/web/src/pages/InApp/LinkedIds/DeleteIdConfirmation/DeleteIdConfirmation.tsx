import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import "./DeleteIdConfirmation.scss";
import { InfoYellowCircleIcon } from "assets";
import { IonLabel } from "@ionic/react";

interface DeleteIdConfirmationProps {
  onConfirm?: () => void;
}

const DeleteIdConfirmation: React.FC<DeleteIdConfirmationProps> = ({
  onConfirm,
}) => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();

  const proceedToRemoval = async () => {
    onConfirm && onConfirm();
  };

  return (
    <div className={`delete-id-dialog ${breakpoint}`}>
      <div className="mn-flex column gap-8 item-center">
        <InfoYellowCircleIcon className="warning-icon" />
        <IonLabel className="mn-content-title warning">
          Delete Linked ID?
        </IonLabel>
      </div>
      <div>
        Deleting the Linked ID is permanent and cannot be undone.
        <br />
        Are you sure you want to continue?
      </div>

      <div className="consent-action-btns">
        <MNButton fill="outline" color="primary" onClick={hideDialog}>
          Cancel
        </MNButton>
        <MNButton
          className="mn-delete-id-btn"
          isFormComponent
          onClick={proceedToRemoval}
        >
          Yes, delete
        </MNButton>
      </div>
    </div>
  );
};

export default DeleteIdConfirmation;
