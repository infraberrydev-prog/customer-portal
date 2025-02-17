import { IonLabel, IonImg } from "@ionic/react";
import photoId from "assets/genericPNG/generic-photo-id.png";
import { UserIcon } from "assets/index";
import { KeyValuePair } from "../KeyPair/KeyValuePair";
import "./ProfileInfoWidget.scss";
import { startCase } from "lodash";

const ProfileInfoWidget = () => {
  const accountStatus = "active"; // TODO: integration with API and Store

  return (
    <div className={`mn-flex column gap-8 mn-card card-padding-24`}>
      {/* Member Photo & ID Section */}
      <div className="mn-flex column gap-16">
        <div className="profile-headline">
          <div className="profile-photo-content">
            {accountStatus ? (
              <IonImg src={photoId} class="id-photo" />
            ) : (
              <UserIcon />
            )}

            <div className="profile-id-content">
              <div className="id-name">
                <span className="id-name-label">Juan S. Dela Cruz</span>{" "}
                <span>
                  <IonLabel className={`mn-status-container ${accountStatus}`}>
                    {startCase(accountStatus)}
                  </IonLabel>
                </span>
              </div>
              <div className="id-num-label">Mediflex ID:</div>
              <div className="id-num-value">
                {accountStatus === "active" ? "0088-8812-7778-0098" : "-"}
              </div>
            </div>
          </div>
        </div>

        {/* Member Information Section */}
        <div className="profile-details-subtitle">Member Information</div>
        <div className="mn-flex wrap gap-8">
          <KeyValuePair keyText="First Name" value="George" />
          <KeyValuePair keyText="Middle Name" value="N/A" />
          <KeyValuePair keyText="Last Name" value="Gatchalian" />
          <KeyValuePair keyText="Extension / Suffix" value="N/A" />
        </div>

        <div className="mn-flex wrap gap-8">
          <KeyValuePair
            keyText="Personal Email Address"
            value="ggatchalian@fxmfg.com"
          />
          <KeyValuePair
            keyText="Personal Contact Number"
            value="+639299940123"
          />
          <KeyValuePair keyText="Gender" value="Male" />
          <KeyValuePair keyText="Date of Birth" value="16-JUN-1985" />
        </div>

        <div className="mn-flex wrap gap-8">
          <KeyValuePair
            keyText="Mother's Maiden Name"
            value="Cecilia Fernandez Santos"
          />
          <KeyValuePair keyText="Civil Status" value="Single" />
          <KeyValuePair keyText="Nationality" value="Filipino" />
        </div>

        <div className="mn-flex wrap gap-8">
          <KeyValuePair
            keyText="Place of Birth - Province"
            value="Metro Manila"
          />
          <KeyValuePair
            keyText="Place of Birth - Municipality / City"
            value="Quezon City"
          />
        </div>
      </div>
    </div>
  );
};

export default ProfileInfoWidget;
