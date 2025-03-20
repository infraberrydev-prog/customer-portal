import "./MemberLinkedIds.scss";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "../../../utils/global";
import IdWidget from "./IdWidget/IdWidget";
import MNBackButton from "components/MNBackButton/MNBackButton";
import ROUTES_URL from "../../../routes/constants/routes";
import { useAuthStore } from "../../../stores/global/auth";
import { shallow } from "zustand/shallow";
import { iMemberLinkedId } from "../../../types/User/users";
import { compact, concat, filter } from "lodash";

const MemberLinkedIds = () => {
  const breakpoint = useBreakpoint();
  const [authUser] = useAuthStore((store) => [store.authUser], shallow);

  const allLinkIds = compact(
    concat(authUser?.verifyIds, authUser?.linkedIds) || []
  );

  const filterNotVerifiedIds = filter(
    allLinkIds,
    (ids: iMemberLinkedId) => !ids.isVerified
  );
  const filterVerifiedIds = filter(
    allLinkIds,
    (ids: iMemberLinkedId) => ids.isVerified
  );

  return (
    <MNPageNavAnimation>
      <div className={`profile-details-page ${breakpoint}`}>
        <MNBackButton label="Back" backUrl={ROUTES_URL.home.index} />
        <div className="profile-details-header">Your Linked IDs</div>
        <div className="profile-details-container">
          <IdWidget
            title="Verified IDs"
            idWidgetType="verified"
            memberLinkedIds={filterVerifiedIds}
          />
          <IdWidget
            title="Other IDs"
            idWidgetType="other"
            memberLinkedIds={filterNotVerifiedIds}
          />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default MemberLinkedIds;
