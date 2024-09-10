import "./Accounts.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import MNBreadcrumbs from "components/forms/MNBreadcrumbs/MNBreadcrumbs";
import { useBreakpoint } from "../../../utils/global";

import { useEffect } from "react";
import ROUTES_URL from "routes/constants/routes";
import { useHeaderStore } from "stores/global/header";
import TransactionTable from "./AccountTable/AccountTable";

export interface IAccountsColumn {
  id: number;
  name: string;
  jobLevel: string;
  position: string;
  healthCreditBalance: string;
  status: string;
}

const BREADCRUMBS_ITEMS = [
  { url: ROUTES_URL.accounts.index, text: "Accounts" },
];

const Accounts = () => {
  const breakpoint = useBreakpoint();
  const { setBreadcrumbsItems } = useHeaderStore();

  useEffect(() => {
    setBreadcrumbsItems(BREADCRUMBS_ITEMS);
  }, []);

  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <div className="account-contents">
          <MNBreadcrumbs />
          <p className="account-subtitle"></p>
          <TransactionTable />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default Accounts;
