import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import JobTable from "./JobTable/JobTable";
import "./HealthCreditDisburseDialog.scss";

const HealthCreditDisburseDialog = () => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();

  return (
    <div className={`health-credit-disburse-confirmation-dialog ${breakpoint}`}>
      <div className="health-credit-disburse-title">Job Level 1</div>
      <div className="health-credit-disburse-desc">Reference Number: PNAC2379543</div>
      <JobTable />
      <div className="hc-footer-text">
        Disbursal Amount for <strong>Jul 2024</strong>
      </div>
      <div className="hc-footer-disbursal-total">
        Total Disbursal: <span>₱10,000.00</span>
      </div>
      <div className="hc-action-btns">
        <MNButton className="mn-health-credit-disburse-btn" onClick={hideDialog}>
          Close
        </MNButton>
      </div>
    </div>
  );
};

export default HealthCreditDisburseDialog;
