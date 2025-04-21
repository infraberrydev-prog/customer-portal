import "./Accounts.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import MNBreadcrumbs from "components/forms/MNBreadcrumbs/MNBreadcrumbs";
import { useBreakpoint } from "../../../utils/global";

import TransactionTable from "./AccountTable/AccountTable";

export interface IAccountsColumn {
  id: number;
  name: string;
  jobLevel: string;
  position: string;
  healthCreditBalance: string;
  status: string;
}

const Accounts = () => {
  const breakpoint = useBreakpoint();

  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <div className="account-contents">
          <MNBreadcrumbs />
          <TransactionTable />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default Accounts;
