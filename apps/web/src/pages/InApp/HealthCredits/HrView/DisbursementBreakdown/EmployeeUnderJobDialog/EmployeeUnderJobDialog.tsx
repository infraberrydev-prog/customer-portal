import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNDialogStore } from "components/MNDialog/store";
import JobTable from "./JobTable/JobTable";
import "./EmployeeUnderJobDialog.scss";

const EmployeeUnderJobDialog = () => {
  const { hideDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();

  return (
    <div className={`emp-under-job-dialog ${breakpoint}`}>
      <div className="emp-under-job-title">Employees under Job Level 1</div>
      <JobTable />
      
      <div className="hc-action-btns">
        <MNButton className="mn-emp-under-job-btn" onClick={hideDialog}>
          Close
        </MNButton>
      </div>
    </div>
  );
};

export default EmployeeUnderJobDialog;
