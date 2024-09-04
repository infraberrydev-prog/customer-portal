import { useMemo } from "react";
import "./Home.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { PAGE_VIEW_CONFIG } from "../../../types/Global/constants";
import EmployeeView from "./EmployeeView/EmployeeView";
import HrView from "./HrView/HrView";
import { useAuthStore } from "../../../stores/global/auth";
import { useBreakpoint } from "../../../utils/global";

const Home = () => {
  const breakpoint = useBreakpoint();
  const { pageView } = useAuthStore();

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
        <div className="home-contents">{renderPageView}</div>
      </div>
    </MNPageNavAnimation>
  );
};

export default Home;
