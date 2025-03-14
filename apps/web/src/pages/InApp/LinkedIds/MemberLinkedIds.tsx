import "./MemberLinkedIds.scss";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "../../../utils/global";
import IdWidget from "./IdWidget/IdWidget";
import MNBackButton from "components/MNBackButton/MNBackButton";
import { useMemberManagementStore } from "../MemberManagement/store";
import { useEffect } from "react";
import philSysPng from "assets/genericPNG/philSys.png";
import philHealthLogo from "assets/genericPNG/phil-health-logo.png";
import philHealthIdFront from "assets/genericPNG/phil-health-id-front.png";
import philHealthIdBack from "assets/genericPNG/phil-health-id-back.png";
import ROUTES_URL from "../../../routes/constants/routes";

const MemberLinkedIds = () => {
  const breakpoint = useBreakpoint();
  const { memberDetails, setMemberDetails } = useMemberManagementStore();
  useEffect(() => {
    setMemberDetails({
      status: "active",
      memberType: "employee",
      memberLinkedIds: [
        {
          id: 1,
          idType: "Philippine Statistics Authority",
          idLogoURL: philSysPng,
          idIsVerified: true,
          idNumber: "2024-00847833",
          idDateVerified: "12-NOV-2024",
          idImagesURL: [],
        },
        {
          id: 2,
          idType: "PhilHealth ID",
          idLogoURL: philHealthLogo,
          idIsVerified: true,
          idNumber: "03-025527945-5",
          idDateVerified: "12-NOV-2024",
          idImagesURL: [philHealthIdFront, philHealthIdBack],
        },
      ],
    });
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
            memberLinkedIds={memberDetails?.memberLinkedIds}
          />
          <IdWidget
            title="Other IDs"
            idWidgetType="other"
            memberLinkedIds={memberDetails?.memberOtherLinkedIds}
          />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default MemberLinkedIds;
