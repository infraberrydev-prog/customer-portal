import "./MemberLinkedIds.scss";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "../../../utils/global";
import IdWidget from "./IdWidget/IdWidget";
import MNBackButton from "components/MNBackButton/MNBackButton";
import { useEffect, useState } from "react";
import ROUTES_URL from "../../../routes/constants/routes";
import { useAuthStore } from "../../../stores/global/auth";
import { shallow } from "zustand/shallow";
import { iMemberLinkedId } from "../../../types/User/users";

const MemberLinkedIds = () => {
  const breakpoint = useBreakpoint();
  const [verifyIds, setVerifyIds] = useState<iMemberLinkedId[]>([]);
  const [authUser] = useAuthStore((store) => [store.authUser], shallow);

  useEffect(() => {
    setVerifyIds(authUser?.verifyIds || []);
  }, [authUser?.verifyIds]);

  return (
    <MNPageNavAnimation>
      <div className={`profile-details-page ${breakpoint}`}>
        <MNBackButton label="Back" backUrl={ROUTES_URL.home.index} />
        <div className="profile-details-header">Your Linked IDs</div>
        <div className="profile-details-container">
          <IdWidget
            title="Verified IDs"
            idWidgetType="verified"
            memberLinkedIds={verifyIds}
          />
          <IdWidget
            title="Other IDs"
            idWidgetType="other"
            memberLinkedIds={
              authUser && authUser?.linkedIds
                ? (authUser?.linkedIds as iMemberLinkedId[])
                : []
            }
          />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default MemberLinkedIds;
