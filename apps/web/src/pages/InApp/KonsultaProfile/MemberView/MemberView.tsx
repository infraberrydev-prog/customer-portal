import "./MemberView.scss";
import { useBreakpoint } from "../../../../utils/global";
import MemberDetails from "./MemberDetails/MemberDetails";
import MemberContactInfo from "./MemberContactInfo/MemberContactInfo";
import DependentsTable from "./DependentsTable/DependentsTable";
import EncountersTable from "./EncountersTable/EncountersTable";
import { useAuthStore } from "stores/global/auth";
import { shallow } from "zustand/shallow";
import { KPP_MEMBER_TYPE_CONFIG } from "../../../../types/Global/constants";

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
  const [authUser, userKppProfile] = useAuthStore(
    (store) => [store.authUser, store.userKppProfile],
    shallow
  );

  return (
    <div className={`user-view ${breakpoint}`}>
      <MemberDetails />
      <MemberContactInfo />
      {authUser?.userDetails?.is_kpp_member &&
        userKppProfile &&
        userKppProfile.membership_type !==
          KPP_MEMBER_TYPE_CONFIG.DEPENDENT.id && ( // todo: integrate correct RBAC here
          <DependentsTable />
        )}
      <EncountersTable />
    </div>
  );
};

export default MemberView;
