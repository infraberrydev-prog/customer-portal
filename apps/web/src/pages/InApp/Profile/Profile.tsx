import "./Profile.scss";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "../../../utils/global";
import AddressWidget from "./Details/AddressWidget/AddressWidget";
import EmploymentInfoWidget from "./Details/EmploymentInfoWidget/EmploymentInfoWidget";
import ProfileInfoWidget from "./Details/ProfileInfoWidget/ProfileInfoWidget";
import IdWidget from "./Details/IdWidget/IdWidget";
import { useMemberData } from "../Home/EmployeeView/MemberCard/provider";

const Profile = () => {
  const breakpoint = useBreakpoint();
  const memberData = useMemberData();

  return (
    <MNPageNavAnimation>
      <div className={`profile-details-page ${breakpoint}`}>
        <div className="profile-details-header">Profile</div>
        <div className="profile-details-container">
          <ProfileInfoWidget />
          {memberData.employeeNumber ? /*to edit when BE setup complete: 
          memberData.emplymentInformation.account.type.code --> code: L (LGU) or E (Company)*/
            <EmploymentInfoWidget /> : <></> 
          }
          <AddressWidget />
          <IdWidget />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default Profile;
