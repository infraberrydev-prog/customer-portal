import "./EmployeeView.scss";
import TransactionTable from "./TransactionTable/TransactionTable";
import HealthCreditsWidget from "./HealthCreditsWidget/HealthCreditsWidget";

export interface Transactions {
  id: number;
  type: string;
  transactionId: number;
  item: string;
  merchant: string;
  amount: string;
  transactionDate: string;
}
export interface User {
  id: number;
  name: string;
  email: string;
  status: "active" | "inactive";
}

const EmployeeView = () => {
  return (
    <div className="health-credits-ctnr">
      <HealthCreditsWidget />
      <TransactionTable />
      {/* refactor this separate component */}
    </div>
  );
};

export default EmployeeView;
