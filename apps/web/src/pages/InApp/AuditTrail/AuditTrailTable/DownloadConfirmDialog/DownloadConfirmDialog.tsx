import { useBreakpoint } from "utils/global";
import "./DownloadConfirmDialog.scss";
import { IonLabel } from "@ionic/react";
import { MNButton } from "../../../../../components/MNButton/MNButton";
import { useMNDialogStore } from "../../../../../components/MNDialog/store";

const DownloadConfirmDialog = ({ onClick }: { onClick: () => void }) => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();

  return (
    <div className={`logout-dialog ${breakpoint}`}>
      <div className="mn-flex column gap-8 item-center">
        <IonLabel className="mn-content-title warning">Download Data</IonLabel>
      </div>
      <div>
        You are download the{" "}
        <span>
          <b>{` table data using filters `}</b>
        </span>
        Would you like to proceed?
      </div>

      <div className="consent-action-btns">
        <MNButton fill="outline" color="primary" onClick={hideDialog}>
          Cancel
        </MNButton>
        <MNButton color="primary" isFormComponent onClick={onClick}>
          Yes, Proceed
        </MNButton>
      </div>
    </div>
  );
};

export default DownloadConfirmDialog;
