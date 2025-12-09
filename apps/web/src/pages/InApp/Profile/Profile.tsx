import "./Profile.scss";
import { useEffect } from "react";
import { IonSpinner } from "@ionic/react";
import { useAuthStore } from "stores/global/auth";
import { useInitAuthUser } from "utils/hooks/useInitAuthUser";
import { useBreakpoint } from "utils/global";
import { MEMBER_ACCOUNT_TYPE_CONFIG } from "types/Global/constants";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import AddressWidget from "./Details/AddressWidget/AddressWidget";
import ProfileInfoWidget from "./Details/ProfileInfoWidget/ProfileInfoWidget";
import EmploymentInfoWidget from "./Details/EmploymentInfoWidget/EmploymentInfoWidget";
import VerifiedIds from "../LinkedIds/IdWidget/VerifiedIds/VerifiedIds";

const Profile = () => {
  const breakpoint = useBreakpoint();
  const { authUser } = useAuthStore();
  const { refetchUserProfile, fetchingUserProfile } = useInitAuthUser();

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
          {authUser?.account.type.code === MEMBER_ACCOUNT_TYPE_CONFIG.C.id &&
            authUser?.employmentInformation && <EmploymentInfoWidget />}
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
