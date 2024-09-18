import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import { SuccessGreenCircleCheck } from "assets/index";
import "./HealthConfigSetupDialog.scss";
import { useEffect, useState } from "react";

const HealthConfigSetupDialog = () => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();
  const [timer, setTimer] = useState(5)
  useEffect(() => {
    if (timer) {
      setTimeout(() => setTimer(timer - 1), 1000)
    } else {
      hideDialog();
    }
    
  }, [timer])

  return (
    <div className={`health-config-confirmation-dialog ${breakpoint}`}>
      <div className="health-config-icon">
      <SuccessGreenCircleCheck />
      </div>
      <div className="health-config-title">Job Level added</div>
      <div className="health-config-desc">You've successfully added a job level.</div>

      <div className="consent-action-btns">
        <MNButton className="mn-health-config-btn" onClick={hideDialog}>
          Close ({`${timer}s`})
        </MNButton>
      </div>
    </div>
  );
};

export default HealthConfigSetupDialog;
