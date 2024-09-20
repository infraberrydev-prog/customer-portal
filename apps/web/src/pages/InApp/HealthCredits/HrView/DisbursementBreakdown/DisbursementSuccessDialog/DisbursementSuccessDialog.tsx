import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { SuccessGreenCircleCheck } from "assets/index";
import "./DisbursementSuccessDialog.scss";
import { useEffect, useState } from "react";

const DisbursementSuccessDialog = () => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();
  const [timer, setTimer] = useState(5);
  useEffect(() => {
    if (timer) {
      setTimeout(() => setTimer(timer - 1), 1000);
    } else {
      hideDialog();
    }
  }, [timer]);

  return (
    <div className={`success-disbursement-confirmation-dialog ${breakpoint}`}>
      <div className="success-disbursement-icon">
        <SuccessGreenCircleCheck />
      </div>
      <div className="success-disbursement-title">
        Health Credits disbursed successfully
      </div>

      <div className="consent-action-btns">
        <MNButton className="mn-success-disbursement-btn" onClick={hideDialog}>
          Close ({`${timer}s`})
        </MNButton>
      </div>
    </div>
  );
};

export default DisbursementSuccessDialog;
