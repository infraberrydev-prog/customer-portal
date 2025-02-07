import { IonLabel, IonImg } from "@ionic/react";
import photoId from "assets/genericPNG/generic-photo-id.png";
import "./MemberInformationView.scss";
import { useMemberManagementStore } from "../../MemberManagementTable/store";
import { UserIcon } from "assets/index";

const MemberInformationView = () => {
  const { memberDetails } = useMemberManagementStore();
  return (
    <div className="mm-view-details">
      <div className="mm-view-details mm-headline">
        <div className="mm-photo-content">
          {memberDetails?.status === "active" ? (
            <IonImg src={photoId} class="id-photo" />
          ) : (
            <UserIcon />
          )}

          <div className="mm-id-content">
            <div className="id-name">
              <span className="id-name-label">Juan S. Dela Cruz</span>{" "}
              <span>
                <IonLabel
                  className={`mn-status-container ${memberDetails?.status}`}
                >
                  {memberDetails?.status}
                </IonLabel>
              </span>
            </div>
            <div className="id-num-label">Mediflex ID:</div>
            <div className="id-num-value">{memberDetails?.status === "active" ? "0088-8812-7778-0098" : "_"}</div>
          </div>
        </div>
      </div>
      <div className="mm-view-detals-header">
        <div className="member-view-subtitle">Member Information</div>
      </div>

      <div className="mm-view-details-content-row">
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">First Name </p>
          <p className="mm-view-text">George</p>
        </div>
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Middle Name</p>
          <p className="mm-view-text">N/A</p>
        </div>
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Last Name</p>
          <p className="mm-view-text">Gatchalian</p>
        </div>
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Extension / Suffix</p>
          <p className="mm-view-text">N/A</p>
        </div>
      </div>
      <div className="mm-view-details-content-row">
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Personal Email Address </p>
          <p className="mm-view-text">ggatchalian@fxmfg.com</p>
        </div>
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Personal Contact Number </p>
          <p className="mm-view-text">+639299940123</p>
        </div>
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Gender</p>
          <p className="mm-view-text">Male</p>
        </div>
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Date of Birth</p>
          <p className="mm-view-text">16-JUN-1985</p>
        </div>
      </div>
      <div className="mm-view-details-content-row">
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Mother’s Maiden Name </p>
          <p className="mm-view-text">Cecilia Fernandez Santos</p>
        </div>
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Civil Status </p>
          <p className="mm-view-text">Single</p>
        </div>
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Nationality</p>
          <p className="mm-view-text">Filipino</p>
        </div>
      </div>
      <div className="mm-view-details-content-row">
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Nationality </p>
          <p className="mm-view-text">Filipino</p>
        </div>
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Place of Birth - Province </p>
          <p className="mm-view-text">Metro Manila</p>
        </div>
        <div className="mm-view-details-content cols-4">
          <p className="mm-view-label">Place of Birth - Municipality / City</p>
          <p className="mm-view-text">Quezon City</p>
        </div>
      </div>
    </div>
  );
};

export default MemberInformationView;
