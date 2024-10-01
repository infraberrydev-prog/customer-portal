import "./HrView.scss";
import HrHealthCreditsWidget from "./HrHealthCreditsWidget/HrHealthCreditsWidget";
import { useBreakpoint } from "../../../../utils/global";
import TransactionTable from "./TransactionTable/TransactionTable";

export interface Transactions {
  id: number;
  type: string;
  jobLevel: string;
  numberOfEmployee: string;
  referenceNumber: string;
  amount: string;
  transactionDate: string;
}

const HrView = () => {
  const breakpoint = useBreakpoint();

  return (
    <div className={`hr-health-credit ${breakpoint}`}>

      <div className="hr-health-credit-header">
        <HrHealthCreditsWidget />
        <TransactionTable />
      </div>
    </div>
  );
};

export default HrView;
