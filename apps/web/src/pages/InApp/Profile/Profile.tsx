import "./Profile.scss";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "../../../utils/global";
import AddressWidget from "./Details/AddressWidget/AddressWidget";
import EmploymentInfoWidget from "./Details/EmploymentInfoWidget/EmploymentInfoWidget";
import ProfileInfoWidget from "./Details/ProfileInfoWidget/ProfileInfoWidget";
import IdWidget from "./Details/IdWidget/IdWidget";

const Profile = () => {
  const breakpoint = useBreakpoint();

  return (
    <MNPageNavAnimation>
      <div className={`profile-details-page ${breakpoint}`}>
        <div className="profile-details-header">Profile</div>
        <div className="profile-details-container">
          <ProfileInfoWidget />
          <EmploymentInfoWidget />
          <AddressWidget />
          <IdWidget />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default Profile;
