import { useMemo } from "react";
import { IonIcon } from "@ionic/react";
import { chevronForward } from "ionicons/icons";
import "./KonsultaProfile.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import NonMemberView from "./NonMemberView/NonMemberView";
import MemberView from "./MemberView/MemberView";
import { useAuthStore } from "../../../stores/global/auth";
import { useBreakpoint } from "../../../utils/global";
import KPPBanner from "./KPPBanner/KPPBanner";
import { MNButton } from "../../../components/MNButton/MNButton";

const KonsultaProfile = () => {
  const breakpoint = useBreakpoint();
  const { authUser } = useAuthStore();

  const renderPageView = useMemo(() => {
    console.log("authUser -- ", authUser);
    const isKPPMember = authUser && authUser.userDetails.is_kpp_member;
    return isKPPMember ? ( // TODO:
      // TODO: API integration - hardcoded to simulate member non member
      <MemberView />
    ) : (
      <NonMemberView />
    );
  }, [authUser]);

  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <div className={`konsulta-contents ${breakpoint}`}>
          <div className="gc-banner-cntr">
            <KPPBanner />
            <MNButton
              fill="outline"
              className="learn-konsulta-btn"
              onClick={() => {
                window.open(
                  "https://www.philhealth.gov.ph/konsulta/",
                  "_blank"
                );
              }}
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
