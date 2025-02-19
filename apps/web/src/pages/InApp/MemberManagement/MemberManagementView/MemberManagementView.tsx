import "./MemberManagementView.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "utils/global";
import MNBackButton from "components/MNBackButton/MNBackButton";
import { MNButton } from "components/MNButton/MNButton";
import { IonIcon } from "@ionic/react";
import { createOutline } from "ionicons/icons";

import MemberInformationView from "./MemberInformationView/MemberInformationView";
import MemberEmploymentInfoView from "./MemberEmploymentInfoView/MemberEmploymentInfoView";
import MemberEmpAddressView from "./MemberEmpAddressView/MemberEmpAddressView";
import MemberLinkedIdView from "./MemberLinkedIdView/MemberLinkedIdView";
import { useMemberManagementStore } from "../store";
import { useEffect } from "react";
import EditMemberDetails from "../EditMemberDetails/EditMemberDetails";

const MemberManagementView = () => {
  const breakpoint = useBreakpoint();
  const { setMemberDetails, memberDetails, setIsEditMember, isEditMember } =
    useMemberManagementStore();
  useEffect(() => {
    setMemberDetails({ status: "active", memberType: "employee" });
  }, []);

  const handleSave = () => {
    setIsEditMember(false);
  };
  return (
    <MNPageNavAnimation>
      <div className={`member-view-page ${breakpoint}`}>
        <div className="member-view-header">
          <MNBackButton label="Back to Member Management" />
          <div className="member-view-cta">
            <MNButton
              onClick={() => {
                setIsEditMember(true);
              }}
              disabled={isEditMember}
            >
              <IonIcon slot="start" icon={createOutline} aria-hidden="true" />
              Edit Member Profile
            </MNButton>
            <MNButton onClick={handleSave} disabled={!isEditMember}>
              Save Changes
            </MNButton>
          </div>
        </div>
        {isEditMember ? (
          <div className="member-view-container">
            <EditMemberDetails />
          </div>
        ) : (
          <div className="member-view-container">
            <MemberInformationView />
            {memberDetails?.memberType === "employee" && (
              <MemberEmploymentInfoView />
            )}
            <MemberEmpAddressView />
            {memberDetails?.status === "active" && <MemberLinkedIdView />}
          </div>
        )}
      </div>
    </MNPageNavAnimation>
  );
};

export default MemberManagementView;
