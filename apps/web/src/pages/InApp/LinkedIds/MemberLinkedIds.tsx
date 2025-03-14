import "./MemberLinkedIds.scss";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "../../../utils/global";
import IdWidget from "./IdWidget/IdWidget";
import MNBackButton from "components/MNBackButton/MNBackButton";
import { useEffect, useState } from "react";
import philHealthIdFront from "assets/genericPNG/phil-health-id-front.png";
import philHealthIdBack from "assets/genericPNG/phil-health-id-back.png";
import ROUTES_URL from "../../../routes/constants/routes";
import { useAuthStore } from "../../../stores/global/auth";
import { shallow } from "zustand/shallow";
import { iMemberLinkedId } from "../../../types/User/users";

const MemberLinkedIds = () => {
  const breakpoint = useBreakpoint();
  const [verifyIds, setVerifyIds] = useState<iMemberLinkedId[]>([]);
  const [authUser] = useAuthStore((store) => [store.authUser], shallow);

  useEffect(() => {
    setVerifyIds([
      {
        backIdUrl: "",
        dateCreated: "2025-03-13T11:06:18.448Z",
        dateVerified: "2025-03-13T11:06:18.448Z",
        description: "Philippine Statistics Authority",
        frontIdUrl: "",
        idNo: "1231231231412",
        isVerified: false,
        type: "NI",
      },
      {
        backIdUrl: philHealthIdBack,
        dateCreated: "2025-03-13T11:06:18.448Z",
        dateVerified: "2025-03-13T11:06:18.448Z",
        description: "PhilHealth ID",
        frontIdUrl: philHealthIdFront,
        idNo: "1231231231412",
        isVerified: true,
        type: "PHI",
      },
    ]);
  }, []);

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
