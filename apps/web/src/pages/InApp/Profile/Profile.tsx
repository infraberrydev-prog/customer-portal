import "./Profile.scss";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "../../../utils/global";
import AddressWidget from "./Details/AddressWidget/AddressWidget";
import ProfileInfoWidget from "./Details/ProfileInfoWidget/ProfileInfoWidget";
import IdWidget from "./Details/IdWidget/IdWidget";
import EmploymentInfoWidget from "./Details/EmploymentInfoWidget/EmploymentInfoWidget";
import { MEMBER_ACCOUNT_TYPE_CONFIG } from "../../../types/Global/constants";
import { useAuthStore } from "../../../stores/global/auth";

const Profile = () => {
  const breakpoint = useBreakpoint();
  const { authUser } = useAuthStore();

  return (
    <MNPageNavAnimation>
      <div className={`profile-details-page ${breakpoint}`}>
        <div className="profile-details-header">Profile</div>
        <div className="profile-details-container">
          <ProfileInfoWidget />
          {authUser?.account.type.code === MEMBER_ACCOUNT_TYPE_CONFIG.C.id &&
            authUser?.employmentInformation && <EmploymentInfoWidget />}
          <AddressWidget />
          <IdWidget />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default Profile;
