import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import "./FileRemovalConfirmation.scss";
import { InfoYellowCircleIcon } from "assets";
import { IonLabel } from "@ionic/react";

interface FileRemovalProps {
  onConfirm?: () => void;
}

const FileRemovalConfirmation: React.FC<FileRemovalProps> = ({ onConfirm }) => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();

  const proceedToRemoval = async () => {
    onConfirm && onConfirm();
  };

  return (
    <div className={`file-removal-dialog ${breakpoint}`}>
      <div className="mn-flex column gap-8 item-center">
        <InfoYellowCircleIcon className="warning-icon" />
        <IonLabel className="mn-content-title warning">Remove File</IonLabel>
      </div>
      <div>
        Are you sure you want to remove the file? <br />
        This action cannot be undone.
      </div>

      <div className="consent-action-btns">
        <MNButton fill="outline" color="primary" onClick={hideDialog}>
          Cancel
        </MNButton>
        <MNButton
          className="mn-file-removal-btn"
          isFormComponent
          onClick={proceedToRemoval}
        >
          Yes, remove file
        </MNButton>
      </div>
    </div>
  );
};

export default FileRemovalConfirmation;
