import { useEffect, useMemo } from "react";
import "./HealthCredits.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import MNBreadcrumbs from "components/forms/MNBreadcrumbs/MNBreadcrumbs";
import { PAGE_VIEW_CONFIG } from "../../../types/Global/constants";
import EmployeeView from "./EmployeeView/EmployeeView";
import HrView from "./HrView/HrView";
import { useAuthStore } from "../../../stores/global/auth";
import { useBreakpoint } from "../../../utils/global";
import ROUTES_URL from "../../../routes/constants/routes";
import { useHeaderStore } from "../../../stores/global/header";

const BREADCRUMBS_ITEMS = [
  { url: ROUTES_URL.healthCredits.index, text: "Health Credits" },
];
const HealthCredits = () => {
  const breakpoint = useBreakpoint();
  const { pageView } = useAuthStore();

  const { setBreadcrumbsItems } = useHeaderStore();
  useEffect(() => {
    setBreadcrumbsItems(BREADCRUMBS_ITEMS);
  }, []);

  const renderPageView = useMemo(() => {
    return pageView === PAGE_VIEW_CONFIG.employee ? (
      <EmployeeView />
    ) : (
      <HrView />
    );
  }, [pageView]);

  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <div className="health-credits-contents">
          <MNBreadcrumbs />
          {renderPageView}
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default HealthCredits;
