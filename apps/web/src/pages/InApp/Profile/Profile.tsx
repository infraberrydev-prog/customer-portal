import "./Profile.scss";
import { useEffect } from "react";
import { IonSpinner } from "@ionic/react";
import { useInitAuthUser } from "utils/hooks/useInitAuthUser";
import { useBreakpoint } from "utils/global";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import AddressWidget from "./Details/AddressWidget/AddressWidget";
import ProfileInfoWidget from "./Details/ProfileInfoWidget/ProfileInfoWidget";
import EmploymentInfoWidget from "./Details/EmploymentInfoWidget/EmploymentInfoWidget";
import VerifiedIds from "../LinkedIds/IdWidget/VerifiedIds/VerifiedIds";
import { useMemberCardStore } from "../Home/EmployeeView/store";

const Profile = () => {
  const { refetchUserProfile, fetchingUserProfile } = useInitAuthUser();
  const { idCards } = useMemberCardStore();
  const mediflexData = idCards.memberCards.mediflexCard[0];
  const breakpoint = useBreakpoint();

  useEffect(() => {
    refetchUserProfile();
  }, [refetchUserProfile]);

  return (
    <MNPageNavAnimation>
      <div className={`profile-details-page ${breakpoint}`}>
        <div className="profile-details-header">
          Profile {fetchingUserProfile && <IonSpinner color="primary" />}
        </div>
        <div className="profile-details-container">
          <ProfileInfoWidget />
          {!!mediflexData.isEmployee && <EmploymentInfoWidget />}
          <AddressWidget />
          <div className="mn-card">
            <VerifiedIds 
              viewProfile={true}
            />
          </div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default Profile;
