import "./HealthConfiguration.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import MNBreadcrumbs from "components/forms/MNBreadcrumbs/MNBreadcrumbs";
import { useBreakpoint } from "../../../utils/global";

import HealthConfigTable from "./HealthConfigTable/HealthConfigTable";

export interface IHealthConfigColumn {
  id: number;
  frequency: string;
  jobLevel: string;
  healthMonthlyBudget: string;
  healthYearlyBudget: string;
}

const HealthConfiguration = () => {
  const breakpoint = useBreakpoint();

  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <div className="health-configuration-contents">
          <MNBreadcrumbs />
          <HealthConfigTable />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default HealthConfiguration;
