import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { InfoBlueCircleIcon } from "assets/index";
import "./HealthConfigDialog.scss";

const HealthConfigDialog = ({ setConfirm }: { setConfirm: () => void }) => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();

  return (
    <div className={`health-config-confirmation-dialog ${breakpoint}`}>
      <div className="health-config-icon">
        <InfoBlueCircleIcon />
      </div>
      <div className="health-config-title">
        Confirm Submission of <br /> Health Configuration
      </div>
      <div className="health-config-desc">
        Are you sure you want to submit this Health Configuration? This action
        cannot be undone.
      </div>

      <div className="consent-action-btns">
        <MNButton fill="outline" color="primary" onClick={hideDialog}>
          Cancel
        </MNButton>
        <MNButton
          className="mn-health-config-btn"
          onClick={() => {
            setConfirm();
            hideDialog();
          }}
        >
          Yes, confrim
        </MNButton>
      </div>
    </div>
  );
};

export default HealthConfigDialog;
