import { IonLabel } from "@ionic/react";
import "./ReimbursementView.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "utils/global";
import ReimbursementTable from "./ReimbursementTable/ReimbursementTable";

const ReimbursementView = () => {
  const breakpoint = useBreakpoint();

  return (
    <MNPageNavAnimation>
      <div className={`reimbursement-page ${breakpoint}`}>
        <IonLabel className="custom-form-name mn-font-lg bold">
          Reimbursements
        </IonLabel>
        <div className={`reimbursement-page-container ${breakpoint}`}>
          {/* <LoaTable></LoaTable> */}
          <ReimbursementTable></ReimbursementTable>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default ReimbursementView;
