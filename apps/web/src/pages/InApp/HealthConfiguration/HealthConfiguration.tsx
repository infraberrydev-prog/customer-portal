import './HealthConfiguration.scss';
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import MNBreadcrumbs from "components/forms/MNBreadcrumbs/MNBreadcrumbs";
import { useBreakpoint } from "../../../utils/global";

import { useEffect } from "react";
import ROUTES_URL from "routes/constants/routes";
import { useHeaderStore } from "stores/global/header";
import HealthConfigTable from "./HealthConfigTable/HealthConfigTable";

export interface IHealthConfigColumn {
  id: number;
  frequency: string;
  jobLevel: string;
  healthMonthlyBudget: string;
  healthYearlyBudget: string;
}

const BREADCRUMBS_ITEMS = [
  { url: ROUTES_URL.accounts.index, text: "Health Configuration" },
];

const HealthConfiguration = () => {
  const breakpoint = useBreakpoint();
  const { setBreadcrumbsItems } = useHeaderStore();

  useEffect(() => {
    setBreadcrumbsItems(BREADCRUMBS_ITEMS);
  }, []);

  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <div className="health-configuration-contents">
          <MNBreadcrumbs />
          <p></p>
          <HealthConfigTable />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default HealthConfiguration;
