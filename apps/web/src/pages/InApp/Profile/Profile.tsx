import "./Profile.scss";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "../../../utils/global";
import AddressWidget from "./Details/AddressWidget/AddressWidget";
import ProfileInfoWidget from "./Details/ProfileInfoWidget/ProfileInfoWidget";
import EmploymentInfoWidget from "./Details/EmploymentInfoWidget/EmploymentInfoWidget";
import { MEMBER_ACCOUNT_TYPE_CONFIG } from "../../../types/Global/constants";
import { useAuthStore } from "../../../stores/global/auth";
// import IdWidget from "../LinkedIds/IdWidget/IdWidget";
import { compact, concat, filter } from "lodash";
import { iMemberLinkedId } from "../../../types/User/users";
import PrincipalIds from "../LinkedIds/PrincipalIds/PrincipalIds";
import { useEffect } from "react";
import { useInitAuthUser } from "utils/hooks/useInitAuthUser";
import { IonSpinner } from "@ionic/react";

const Profile = () => {
  const breakpoint = useBreakpoint();
  const { authUser } = useAuthStore();
  const { refetchUserProfile, fetchingUserProfile } = useInitAuthUser();

  useEffect(() => {
    refetchUserProfile();
  }, [refetchUserProfile]);

  const allLinkIds = compact(
    concat(authUser?.verifyIds, authUser?.linkedIds) || []
  );

  const filterVerifiedIds = filter(
    allLinkIds,
    (ids: iMemberLinkedId) => ids.isVerified
  );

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
          {/* <IdWidget
            title="Linked IDs"
            idWidgetType="verified"
            memberLinkedIds={filterVerifiedIds as iMemberLinkedId[]}
            hideActionBtn={true}
            showButtonViewIds
            showPagination={false}
          /> */}
          <div className="mn-card">
            <PrincipalIds
              verifiedIds={filterVerifiedIds as iMemberLinkedId[]}
              hideVerifyId={true}
              viewProfile={true}
            />
          </div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default Profile;
