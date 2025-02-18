import "./MemberManagementEditMember.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "utils/global";
import MNBackButton from "components/MNBackButton/MNBackButton";
import { MNButton } from "components/MNButton/MNButton";
import { IonIcon } from "@ionic/react";
import { createOutline } from "ionicons/icons";
import MemberInformationEdit from "./MemberInformationEdit/MemberInformationEdit";
import MemberEmploymentInfoEdit from "./MemberEmploymentInfoEdit/MemberEmploymentInfoEdit";
import MemberEmpAddressEdit from "./MemberEmpAddressEdit/MemberEmpAddressEdit";
import { useMemberManagementStore } from "../store";
import { useEffect } from "react";

const MemberManagementEditMember = () => {
  const breakpoint = useBreakpoint();
  const { setMemberDetails } = useMemberManagementStore();
  useEffect(() => {
    setMemberDetails({ status: "inactive", memberType: "employee" });
  }, []);
  return (
    <MNPageNavAnimation>
      <div className={`member-view-page ${breakpoint}`}>
        <div className="member-view-header">
          <MNBackButton label="Back to Member Management" />
          <div className="member-view-cta">
            <MNButton disabled onClick={() => {}}>
              <IonIcon slot="start" icon={createOutline} aria-hidden="true" />
              Edit Member Profile
            </MNButton>
            <MNButton disabled>Save Changes</MNButton>
          </div>
        </div>
        <div className="member-view-container">
          <MemberInformationEdit />
          <MemberEmploymentInfoEdit />
          <MemberEmpAddressEdit />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default MemberManagementEditMember;
