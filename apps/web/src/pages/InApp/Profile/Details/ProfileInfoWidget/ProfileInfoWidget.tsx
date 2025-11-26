import { IonImg, IonLabel } from "@ionic/react";
import { UserIcon, VerifiedCheck } from "assets/index";
import "./ProfileInfoWidget.scss";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useAuthStore } from "stores/global/auth";
import { MEMBER_STATUS_CONFIG } from "../../../../../types/Global/constants";
import { isEmpty, startCase } from "lodash";
import { formatContactNumber } from "utils/global";
import {
  formatCardNumber,
  formatToTitleCase,
  formatToTitleCaseExtensionName,
} from "utils/lib/common";
import { useExclusionFieldsBySubdomain } from "utils/hooks/useExclusionFieldsBySubdomain";
import { iExclusionFields } from "types/Global/global";
import { useWindowSize } from "react-use";

const ProfileInfoWidget = () => {
  const { authUser } = useAuthStore();
  const excludedFields: iExclusionFields | null =
    useExclusionFieldsBySubdomain();
  const isStatusActive =
    authUser?.profile?.status === MEMBER_STATUS_CONFIG.A.id;
  const { width } = useWindowSize();
  const isSmallDevice = width <= 380;
  const accountStatus = authUser?.profile?.statusDescription.toLowerCase();

  return (
    <div
      className={`mn-flex column gap-8 mn-card ${
        isSmallDevice ? "card-padding-custom" : "card-padding-24"
      }`}
    >
      {/* Member Photo & ID Section */}
      <div className="profile-info-widget mn-flex column gap-16">
        <div className={`profile-headline ${isSmallDevice && "isSmallDevice"}`}>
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
                  {`${formatToTitleCase(
                    authUser?.profile?.personal?.firstName
                  )} 
                    ${
                      authUser?.profile?.personal?.middleName
                        ? `${formatToTitleCase(
                            authUser.profile.personal.middleName.charAt(0)
                          )}.` // Display only the first initial of middleName
                        : ""
                    } ${formatToTitleCase(
                    authUser?.profile?.personal?.lastName
                  )} ${
                    authUser?.profile?.personal?.suffix
                      ? formatToTitleCaseExtensionName(
                          authUser.profile.personal.suffix
                        )
                      : ""
                  }`}
                </span>
                <IonLabel className={`mn-status-container ${accountStatus}`}>
                  {startCase(accountStatus)}
                </IonLabel>
              </div>
              <div
                className={`${
                  !isEmpty(authUser?.profile.referrerCode) &&
                  "id-referrer-container"
                }`}
              >
                <div
                  className={`${
                    !isEmpty(authUser?.profile.referrerCode) &&
                    "id-num-referrer-code"
                  }`}
                >
                  <div
                    className={`id-num-label ${
                      isSmallDevice && "isSmallDevice"
                    }`}
                  >
                    Mediflex ID:
                  </div>
                  <div
                    className={`id-num-value ${
                      isSmallDevice && "isSmallDevice"
                    }`}
                  >
                    {isStatusActive
                      ? formatCardNumber(
                          authUser?.profile?.cardInformation.cardNumber
                        )
                      : "-"}
                  </div>
                </div>
                {!isEmpty(authUser?.profile.referrerCode) && (
                  <div className={`id-num-referrer-code`}>
                    <div
                      className={`id-num-label ${
                        isSmallDevice && "isSmallDevice"
                      }`}
                    >
                      Authorized Representative Code:
                    </div>
                    <div
                      className={`id-num-value ${
                        isSmallDevice && "isSmallDevice"
                      }`}
                    >
                      {isStatusActive ? authUser?.profile?.referrerCode : "-"}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Member Information Section */}
        <div className="profile-details-subtitle">Member Information</div>
        <div className="mn-flex between wrap gap-8">
          <MNKeyValuePair
            keyText="First Name"
            value={formatToTitleCase(authUser?.profile?.personal?.firstName)}
          />
          <MNKeyValuePair
            keyText="Middle Name"
            value={formatToTitleCase(authUser?.profile?.personal?.middleName)}
          />
          <MNKeyValuePair
            keyText="Last Name"
            value={formatToTitleCase(authUser?.profile?.personal?.lastName)}
          />
          <MNKeyValuePair
            keyText="Extension / Suffix"
            value={formatToTitleCaseExtensionName(
              authUser?.profile?.personal?.suffix
            )}
          />
        </div>

        <div className="mn-flex between wrap gap-8 email">
          <MNKeyValuePair
            keyText="Personal Email Address"
            value={
              <span
                style={{
                  display: "flex",
                  width: "290px",
                  alignItems: "center",
                  marginBottom: "8px",
                  gap: "4px",
                  wordBreak: "break-word",
                }}
              >
                <div className="verified-icon">
                  <VerifiedCheck />
                </div>
                {authUser?.profile?.personal?.email}
              </span>
            }
          />

          <MNKeyValuePair
            keyText="Personal Contact Number"
            value={formatContactNumber(
              authUser?.profile?.personal?.contactNumber
            )}
          />
          <MNKeyValuePair
            keyText="Gender"
            value={authUser?.profile?.personal?.gender?.description}
          />
          <MNKeyValuePair
            keyText="Date of Birth"
            value={authUser?.profile?.personal?.dateOfBirth}
          />
        </div>

        <div className="mn-flex between wrap gap-8">
          {!excludedFields?.motherMaidenName && (
            <MNKeyValuePair
              keyText="Mother's Maiden Name"
              value={
                `${
                  formatToTitleCase(
                    authUser?.profile?.personal?.motherFirstName
                  ) || ""
                } 
               ${
                 formatToTitleCase(
                   authUser?.profile?.personal?.motherMiddleName
                 ) || ""
               } ${
                  formatToTitleCase(
                    authUser?.profile?.personal?.motherLastName
                  ) || ""
                }`.trim() || ""
              }
            />
          )}
          <MNKeyValuePair
            keyText="Civil Status"
            value={authUser?.profile?.personal?.civilStatus?.description}
          />
          <MNKeyValuePair
            keyText="Nationality"
            value={authUser?.profile?.nationality?.description}
          />
          {/* Do not remove: Empty element to match responsive layout */}
          {excludedFields?.motherMaidenName && (
            <MNKeyValuePair keyText="" value={" "} />
          )}
          <MNKeyValuePair keyText="" value={" "} />
        </div>
        {!excludedFields?.placeOfBirthCountry &&
          !excludedFields?.placeOfBirthProvince &&
          !excludedFields?.placeOfBirthCity && (
            <div className="mn-flex between wrap gap-8">
              <MNKeyValuePair
                keyText="Place of Birth - Country"
                value={authUser?.profile?.placeOfBirth?.country.description}
              />
              <MNKeyValuePair
                keyText="Place of Birth - Province"
                value={authUser?.profile?.placeOfBirth?.province?.description}
              />
              <MNKeyValuePair
                keyText="Place of Birth - Municipality / City"
                value={
                  authUser?.profile?.placeOfBirth?.cityMunicipality?.description
                }
              />
              {/* Do not remove: Empty element to match responsive layout */}
              <MNKeyValuePair keyText="" value={" "} />
            </div>
          )}
      </div>
    </div>
  );
};

export default ProfileInfoWidget;
