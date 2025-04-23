import { useEffect } from "react";
import "./HealthCredits.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import MNBreadcrumbs from "components/forms/MNBreadcrumbs/MNBreadcrumbs";
import EmployeeView from "./EmployeeView/EmployeeView";
import { useBreakpoint } from "../../../utils/global";
import ROUTES_URL from "routes/constants/routes";
import { useHeaderStore } from "../../../stores/global/header";

const BREADCRUMBS_ITEMS = [
  { url: ROUTES_URL.healthCredits.index, text: "Health Credits" },
];
const HealthCredits = () => {
  const breakpoint = useBreakpoint();

  const { setBreadcrumbsItems } = useHeaderStore();
  useEffect(() => {
    setBreadcrumbsItems(BREADCRUMBS_ITEMS);
  }, []);

  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <div className={`health-credits-contents ${breakpoint}`}>
          <div className="hr-hc-header">
            <MNBreadcrumbs />
          </div>
          <EmployeeView />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default HealthCredits;
