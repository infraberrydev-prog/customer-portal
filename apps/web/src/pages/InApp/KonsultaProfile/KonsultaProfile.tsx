import { useMemo } from "react";
import { IonIcon } from "@ionic/react";
import { chevronForward } from "ionicons/icons";
import "./KonsultaProfile.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { PAGE_VIEW_CONFIG } from "../../../types/Global/constants";
import NonMemberView from "./NonMemberView/NonMemberView";
import MemberView from "./MemberView/MemberView";
import { useAuthStore } from "../../../stores/global/auth";
import { useBreakpoint } from "../../../utils/global";
import GuestBanner from "./KPPBanner/KPPBanner";
import { MNButton } from "../../../components/MNButton/MNButton";

const KonsultaProfile = () => {
  const breakpoint = useBreakpoint();
  const { pageView } = useAuthStore();

  const renderPageView = useMemo(() => {
    return pageView === PAGE_VIEW_CONFIG.employee ? (
      <NonMemberView />
    ) : (
      <MemberView />
    );
  }, [pageView]);

  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <div className="konsulta-contents">
          <div className="gc-banner-cntr">
            <GuestBanner />
            <MNButton
              fill="outline"
              className="learn-konsulta-btn"
              onClick={() => {}}
              children={
                <>
                  Learn more about Konsulta &nbsp;
                  <IonIcon src={chevronForward} />
                </>
              }
            />
          </div>

          {renderPageView}
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default KonsultaProfile;
