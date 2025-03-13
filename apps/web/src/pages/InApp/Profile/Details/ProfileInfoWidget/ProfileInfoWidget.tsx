import { IonImg, IonLabel } from "@ionic/react";
import { UserIcon } from "assets/index";
import "./ProfileInfoWidget.scss";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useAuthStore } from "stores/global/auth";
import { MEMBER_STATUS_CONFIG } from "../../../../../types/Global/constants";
import { startCase } from "lodash";

const ProfileInfoWidget = () => {
  const { authUser } = useAuthStore();
  const isStatusActive =
    authUser?.profile?.status === MEMBER_STATUS_CONFIG.A.id;

  const accountStatus = authUser?.profile?.statusDescription.toLowerCase();

  return (
    <div className={`mn-flex column gap-8 mn-card card-padding-24`}>
      {/* Member Photo & ID Section */}
      <div className="mn-flex column gap-16">
        <div className="profile-headline">
          <div className="profile-photo-content">
            {isStatusActive && authUser?.biometrics?.faceBiometricsUrl ? (
              <IonImg
                src={authUser?.biometrics?.faceBiometricsUrl}
                class="id-photo"
              />
            ) : (
              <UserIcon />
            )}

            <div className="profile-id-content">
              <div className="id-name">
                <span className="id-name-label">
                  {`${authUser?.profile?.personal?.firstName} ${
                    authUser?.profile?.personal?.middleName
                      ? `${authUser.profile.personal.middleName.charAt(0)}.` // Display only the first initial of middleName
                      : ""
                  } ${authUser?.profile?.personal?.lastName} ${
                    authUser?.profile?.personal?.suffix
                      ? authUser.profile.personal.suffix
                      : ""
                  }`}
                </span>
                <span>
                  <IonLabel className={`mn-status-container ${accountStatus}`}>
                    {startCase(accountStatus)}
                  </IonLabel>
                </span>
              </div>
              <div className="id-num-label">Mediflex ID:</div>
              <div className="id-num-value">
                {isStatusActive
                  ? authUser?.profile?.cardInformation.cardNumber
                  : "-"}
              </div>
            </div>
          </div>
        </div>

        {/* Member Information Section */}
        <div className="profile-details-subtitle">Member Information</div>
        <div className="mn-flex wrap gap-8">
          <MNKeyValuePair
            keyText="First Name"
            value={authUser?.profile?.personal?.firstName || "N/A"}
          />
          <MNKeyValuePair
            keyText="Middle Name"
            value={authUser?.profile?.personal?.middleName || "N/A"}
          />
          <MNKeyValuePair
            keyText="Last Name"
            value={authUser?.profile?.personal?.lastName || "N/A"}
          />
          <MNKeyValuePair
            keyText="Extension / Suffix"
            value={authUser?.profile?.personal?.suffix || "N/A"}
          />
        </div>

        <div className="mn-flex wrap gap-8">
          <MNKeyValuePair
            keyText="Personal Email Address"
            value={authUser?.profile?.personal?.email || "N/A"}
          />
          <MNKeyValuePair
            keyText="Personal Contact Number"
            value={authUser?.profile?.personal?.contactNumber || "N/A"}
          />
          <MNKeyValuePair
            keyText="Gender"
            value={authUser?.profile?.personal?.gender?.description || "N/A"}
          />
          <MNKeyValuePair
            keyText="Date of Birth"
            value={authUser?.profile?.personal?.dateOfBirth || "N/A"}
          />
        </div>

        <div className="mn-flex wrap gap-8">
          <MNKeyValuePair
            keyText="Mother's Maiden Name"
            value={
              `${authUser?.profile?.personal?.motherFirstName || ""} ${
                authUser?.profile?.personal?.motherMiddleName || ""
              } ${authUser?.profile?.personal?.motherLastName || ""}`.trim() ||
              "N/A"
            }
          />
          <MNKeyValuePair
            keyText="Civil Status"
            value={
              authUser?.profile?.personal?.civilStatus?.description || "N/A"
            }
          />
          <MNKeyValuePair
            keyText="Nationality"
            value={authUser?.profile?.nationality?.description || "N/A"}
          />
        </div>

        <div className="mn-flex wrap gap-8">
          <MNKeyValuePair
            keyText="Place of Birth - Country"
            value={
              authUser?.profile?.placeOfBirth?.country.description || "N/A"
            }
          />
          <MNKeyValuePair
            keyText="Place of Birth - Province"
            value={
              authUser?.profile?.placeOfBirth?.province?.description || "N/A"
            }
          />
          <MNKeyValuePair
            keyText="Place of Birth - Municipality / City"
            value={
              authUser?.profile?.placeOfBirth?.cityMunicipality?.description ||
              "N/A"
            }
          />
        </div>
      </div>
    </div>
  );
};

export default ProfileInfoWidget;
