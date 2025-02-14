import "./MemberLinkedIdView.scss";
import { IonImg } from "@ionic/react";
import verifiedPng from "assets/genericPNG/verified-icon.png";
import philSysPng from "assets/genericPNG/philSys.png";
import philHealthLogo from "assets/genericPNG/phil-health-logo.png";
import philHealthIdFront from "assets/genericPNG/phil-health-id-front.png";
import philHealthIdBack from "assets/genericPNG/phil-health-id-back.png";

const MemberLinkedIdView = () => {
  return (
    <div className="mm-view-details">
      <div className="mm-view-detals-header">
        <div className="member-view-subtitle">Linked IDs</div>
      </div>

      <div className="mm-view-details">
        <div className="mm-view-detals-header">
          <div className="member-view-subtitle">National ID</div>
        </div>
        <div className="mm-view-detals-header">
          <div className="member-view-subtitle">
            <span>Philippine Statistics Authority</span>
            <div className="mm-view-verify-content">
              <IonImg className="mm-view-img" src={philSysPng} />
              <div className="mm-view-verified">
                Verified
                <IonImg className="verified-icon" src={verifiedPng} />
              </div>
            </div>
          </div>
        </div>
        <div className="mm-view-details-content-row">
          <div className="mm-view-details-content cols-2">
            <p className="mm-view-label">ID Number</p>
            <p className="mm-view-text">2024-00847833</p>
          </div>
          <div className="mm-view-details-content cols-2">
            <p className="mm-view-label">Date Verified </p>
            <p className="mm-view-text">12-NOV-2024</p>
          </div>
        </div>
      </div>

      <div className="mm-view-details">
        <div className="mm-view-detals-header">
          <div className="member-view-subtitle">
            <span>PhilHealth ID</span>
            <div className="mm-view-verify-content">
              <IonImg className="mm-view-img" src={philHealthLogo} />
              <div className="mm-view-verified">
                Verified
                <IonImg className="verified-icon" src={verifiedPng} />
              </div>
            </div>
          </div>
        </div>
        <div className="mm-view-details-content-row">
          <div className="mm-view-details-content cols-2">
            <p className="mm-view-label">ID Number</p>
            <p className="mm-view-text">03-025527945-5</p>
          </div>
          <div className="mm-view-details-content cols-2">
            <p className="mm-view-label">Date Verified </p>
            <p className="mm-view-text">12-NOV-2024</p>
          </div>
        </div>
        <div className="mm-view-details-content-row">
          <div className="mm-view-details-content cols-2">
            <p className="mm-view-label">ID Number</p>
            <div className="mm-view-text">
              <div className="mm-photos">
                <IonImg className="mm-view-img" src={philHealthIdFront} />
                <IonImg className="mm-view-img" src={philHealthIdBack} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberLinkedIdView;
