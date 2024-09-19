import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { InfoBlueCircleIcon } from "assets/index";
import "./ConfirmDisbursementDialog.scss";

const ConfirmDisbursementDialog = ({
  setConfirm,
}: {
  setConfirm: () => void;
}) => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();

  return (
    <div className={`disbursement-confirmation-dialog ${breakpoint}`}>
      <div className="disbursement-confirmation-icon">
        <InfoBlueCircleIcon />
      </div>
      <div className="disbursement-confirmation-title">
        Confirm disbursement of <br /> Health Credits
      </div>
      <div className="disbursement-confirmation-desc">
        Are you sure you want to disburse Health Credits to this Job Level?
      </div>

      <div className="consent-action-btns">
        <MNButton fill="outline" color="primary" onClick={hideDialog}>
          Cancel
        </MNButton>
        <MNButton
          className="mn-disbursement-confirmation-btn"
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

export default ConfirmDisbursementDialog;
