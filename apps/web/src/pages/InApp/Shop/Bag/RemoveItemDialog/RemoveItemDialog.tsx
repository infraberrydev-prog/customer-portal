import { InfoYellowCircleIcon } from "assets/index";
import "./RemoveItemDialog.scss";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";

interface RemoveItemDialogProps {
  onConfirm: () => void;
}

const RemoveItemDialog = ({ onConfirm }: RemoveItemDialogProps) => {
  const { hideDialog } = useMNDialogStore();
  return (
    <div className="mn-flex column gap-24 remove-item-dialog">
      <div className="mn-flex column gap-12 item-center remove-item-dialog-content">
        <InfoYellowCircleIcon />
        <div className="mn-flex column gap-8 mn-text center remove-item-dialog-text">
          <div className="remove-item-selected">Remove Selected?</div>
          <div className="remove-item-confirmation">
            Are you sure you want to remove the selected items? This action
            cannot be undone.
          </div>
        </div>
      </div>
      <div className="mn-flex row item-center between gap-8 remove-item-dialog-btn">
        <MNButton fill="outline" color="primary" onClick={hideDialog}>
          Cancel
        </MNButton>
        <MNButton
          className="remove-item-btn"
          onClick={onConfirm}
          isFormComponent
        >
          Yes, remove
        </MNButton>
      </div>
    </div>
  );
};

export default RemoveItemDialog;
