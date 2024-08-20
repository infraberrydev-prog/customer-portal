import { useEffect, useMemo } from "react";
import { useHeaderStore } from "stores/global/header";
import "./Home.scss";
import ROUTES_URL from "routes/constants/routes";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import MNBreadcrumbs from "components/forms/MNBreadcrumbs/MNBreadcrumbs";
import { PAGE_VIEW_CONFIG } from "../../../types/Global/constants";
import EmployeeView from "./EmployeeView/EmployeeView";
import HrView from "./HrView/HrView";
import { useAuthStore } from "../../../stores/global/auth";
import { useBreakpoint } from "../../../utils/global";

const BREADCRUMBS_ITEMS = [{ url: ROUTES_URL.home.index, text: "Home" }];
const Home = () => {
  const { setBreadcrumbsItems } = useHeaderStore();
  const breakpoint = useBreakpoint();
  const { pageView } = useAuthStore();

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
        <MNBreadcrumbs />
        <div className="home-contents">
          <div className="home-welcome-text">
            Welcome to
            <span className="project-name">{`Customer Portal`}</span>
            {renderPageView}
          </div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default Home;
