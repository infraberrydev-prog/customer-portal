import "./MemberView.scss";
import { useBreakpoint } from "../../../../utils/global";
import MemberDetails from "./MemberDetails/MemberDetails";
import MemberContactInfo from "./MemberContactInfo/MemberContactInfo";
import DependentsTable from "./DependentsTable/DependentsTable";
import EncountersTable from "./EncountersTable/EncountersTable";
import { useAuthStore } from "stores/global/auth";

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
  const { authUser } = useAuthStore();

  return (
    <div className={`user-view ${breakpoint}`}>
      <MemberDetails />
      <MemberContactInfo />
      {authUser?.userDetails?.role[0].roleName === "principal" && (
        <DependentsTable />
      )}
      <EncountersTable />
    </div>
  );
};

export default MemberView;
