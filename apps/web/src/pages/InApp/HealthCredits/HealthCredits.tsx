import { useEffect } from "react";
import "./HealthCredits.scss";
import { useHeaderStore } from "stores/global/header";
import ROUTES_URL from "routes/constants/routes";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import MNBreadcrumbs from "components/forms/MNBreadcrumbs/MNBreadcrumbs";
import { useBreakpoint } from "../../../utils/global";
import TransactionTable from "./TransactionTable/TransactionTable";

const BREADCRUMBS_ITEMS = [
  { url: ROUTES_URL.healthCredits.index, text: "Health Credits" },
];
export interface User {
  id: number;
  name: string;
  email: string;
  status: "active" | "inactive";
}

const HealthCredits = () => {
  const { setBreadcrumbsItems } = useHeaderStore();
  useEffect(() => {
    setBreadcrumbsItems(BREADCRUMBS_ITEMS);
  }, []);

  const breakpoint = useBreakpoint();

  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <MNBreadcrumbs />
        <div className="health-credits-page">
          <TransactionTable />
          {/* refactor this separate component */}
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default HealthCredits;
