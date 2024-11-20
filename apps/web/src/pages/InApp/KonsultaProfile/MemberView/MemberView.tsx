import "./MemberView.scss";
import { useBreakpoint } from "../../../../utils/global";
import MemberDetails from "./MemberDetails/MemberDetails";

export interface Transactions {
  id: number;
  type: string;
  jobLevel: string;
  numberOfEmployee: string;
  referenceNumber: string;
  amount: string;
  transactionDate: string;
}

const MemberView = () => {
  const breakpoint = useBreakpoint();

  return (
    <div className={`user-view ${breakpoint}`}>
      <MemberDetails />
    </div>
  );
};

export default MemberView;
