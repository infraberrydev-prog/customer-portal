import "./UserView.scss";
import { useBreakpoint } from "../../../../utils/global";

export interface Transactions {
  id: number;
  type: string;
  jobLevel: string;
  numberOfEmployee: string;
  referenceNumber: string;
  amount: string;
  transactionDate: string;
}

const UserView = () => {
  const breakpoint = useBreakpoint();

  return (
    <div className={`user-view ${breakpoint}`}>
      <div className="user-welcome-header">
        With konsulta profile view
      </div>
    </div>
  );
};

export default UserView;
