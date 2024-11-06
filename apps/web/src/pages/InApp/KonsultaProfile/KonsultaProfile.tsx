import { useMemo } from "react";
import "./KonsultaProfile.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { PAGE_VIEW_CONFIG } from "../../../types/Global/constants";
import GuestView from "./GuestView/GuestView";
import UserView from "./UserView/UserView";
import { useAuthStore } from "../../../stores/global/auth";
import { useBreakpoint } from "../../../utils/global";

const KonsultaProfile = () => {
  const breakpoint = useBreakpoint();
  const { pageView } = useAuthStore();

  const renderPageView = useMemo(() => {
    return pageView === PAGE_VIEW_CONFIG.employee ? (
      <GuestView />
    ) : (
      <UserView />
    );
  }, [pageView]);

  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <div className="konsulta-contents">{renderPageView}</div>
      </div>
    </MNPageNavAnimation>
  );
};

export default KonsultaProfile;
