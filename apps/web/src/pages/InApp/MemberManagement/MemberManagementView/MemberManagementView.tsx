import "./MemberManagementView.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "utils/global";
// import { FileIcon } from "assets/index";
import MNBackButton from "components/MNBackButton/MNBackButton";
import { MNButton } from "components/MNButton/MNButton";
import { IonIcon } from "@ionic/react";
import { createOutline } from "ionicons/icons";

import MemberInformationView from "./MemberInformationView/MemberInformationView";
import MemberEmploymentInfoView from "./MemberEmploymentInfoView/MemberEmploymentInfoView";
import MemberEmpAddressView from "./MemberEmpAddressView/MemberEmpAddressView";
import MemberLinkedIdView from "./MemberLinkedIdView/MemberLinkedIdView";
import { useMemberManagementStore } from "../MemberManagementTable/store";
import { useEffect } from "react";

const MemberManagementView = () => {
  const breakpoint = useBreakpoint();
  const { setMemberDetails, memberDetails } = useMemberManagementStore();
  useEffect(() => {
    setMemberDetails({ status: "active", memberType: "employee" });
  }, []);
  return (
    <MNPageNavAnimation>
      <div className={`member-view-page ${breakpoint}`}>
        <div className="member-view-header">
          <MNBackButton label="Back to Member Management" />
          <div className="member-view-cta">
            <MNButton onClick={() => {}}>
              <IonIcon slot="start" icon={createOutline} aria-hidden="true" />
              Edit Member Profile
            </MNButton>
            <MNButton disabled>Save Changes</MNButton>
          </div>
        </div>
        <div className="member-view-container">
          <MemberInformationView />
          {memberDetails?.memberType === "employee" && (
            <MemberEmploymentInfoView />
          )}
          <MemberEmpAddressView />
          {memberDetails?.status === "active" && <MemberLinkedIdView />}
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default MemberManagementView;
