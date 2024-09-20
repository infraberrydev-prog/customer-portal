import "./DisbursementBreakdown.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "utils/global";
import MNBackButton from "components/MNBackButton/MNBackButton";
import DisbursementTable from "./DisbursementTable/DisbursementTable";

const DisbursementBreakdown = () => {
  const breakpoint = useBreakpoint();
  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <div className={`disbursement-page ${breakpoint}`}>
          <div className="disbursement-breadcrum">
            <MNBackButton label="Back to Health Credits" />
          </div>
          <DisbursementTable />
          
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default DisbursementBreakdown;
