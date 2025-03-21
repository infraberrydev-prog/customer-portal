import { IonLabel, IonImg } from "@ionic/react";
import startCase from "lodash/startCase";
import "./PersonalInfoCard.scss";
import { UserIcon } from "assets/index";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useMemberManagementStore } from "../../../store";
import { shallow } from "zustand/shallow";
import { MEMBER_STATUS_CONFIG } from "types/Global/constants";
import { formatCardNumber, formatContactNumber } from "utils/global";
import dayjs from "dayjs";
import { iGenericLookUpObj } from "types/Global/global";
import { DEFAULT_DATE_FORMAT } from "utils/lib/validations";

const PersonalInfoCard = () => {
  const [memberDetails] = useMemberManagementStore(
    (store) => [store.memberDetails],
    shallow
  );
  const accountStatus = memberDetails?.status;

  if (!memberDetails) return;
  return (
    <div className={`mn-flex column gap-8 mn-card card-padding-24`}>
      {/* Member Photo & ID Section */}
      <div className="mn-flex column gap-16">
        <div className="mm-details-profile-headline">
          {memberDetails && memberDetails.memberPhoto ? (
            <IonImg src={memberDetails.memberPhoto} class="id-photo" />
          ) : (
            <UserIcon />
          )}
          <div className="mm-details-profile-photo-content">
            <div className="mm-details-profile-id-content">
              <div className="id-name">
                <span className="id-name-label">{`${memberDetails.firstName} ${memberDetails.middleName} ${memberDetails.lastName}`}</span>{" "}
                <span>
                  <IonLabel
                    className={`mn-status-container ${accountStatus?.toLowerCase()}`}
                  >
                    {startCase(accountStatus)}
                  </IonLabel>
                </span>
              </div>
              <div className="id-num-label">Mediflex ID:</div>
              <div className="id-num-value">
                {accountStatus === MEMBER_STATUS_CONFIG.A.name &&
                memberDetails?.cardInfo
                  ? formatCardNumber(memberDetails?.cardInfo.cardNumber)
                  : "-"}
              </div>
            </div>
          </div>
        </div>

        {/* Member Information Section */}
        <div className="profile-details-subtitle">Member Information</div>
        <div className="mn-flex content-container wrap gap-8">
          <MNKeyValuePair
            keyText="First Name"
            value={memberDetails?.firstName}
          />
          <MNKeyValuePair
            keyText="Middle Name"
            value={memberDetails?.middleName}
          />
          <MNKeyValuePair keyText="Last Name" value={memberDetails?.lastName} />
          <MNKeyValuePair
            keyText="Extension / Suffix"
            value={memberDetails?.extensionName}
          />
        </div>

        <div className="mn-flex content-container wrap gap-8">
          <MNKeyValuePair
            keyText="Personal Email Address"
            value={memberDetails?.personalEmailAddress}
          />
          <MNKeyValuePair
            keyText="Personal Mobile Number"
            value={formatContactNumber(
              memberDetails?.personalMobileNumber ?? ""
            )}
          />
          <MNKeyValuePair
            keyText="Gender"
            value={
              (memberDetails?.gender as iGenericLookUpObj).description ?? ""
            }
          />
          <MNKeyValuePair
            keyText="Date of Birth"
            value={dayjs(memberDetails?.dateOfBirth).format(
              DEFAULT_DATE_FORMAT
            )}
          />
        </div>

        <div className="mn-flex content-container wrap gap-8">
          <MNKeyValuePair
            keyText="Mother's Maiden Name"
            value={memberDetails?.mothersMaidenName}
          />
          <MNKeyValuePair
            keyText="Civil Status"
            value={
              (memberDetails?.civilStatus as iGenericLookUpObj).description
            }
          />
          <MNKeyValuePair
            keyText="Nationality"
            value={
              (memberDetails?.nationality as iGenericLookUpObj).description
            }
          />
          {/* Do not remove: Empty element to match responsive layout */}
          <MNKeyValuePair keyText="" value={" "} />
        </div>

        <div className="mn-flex content-container wrap gap-8">
          <MNKeyValuePair
            keyText="Place of Birth - Country"
            value={
              (memberDetails?.placeOfBirthCountry as iGenericLookUpObj)
                .description
            }
          />
          <MNKeyValuePair
            keyText="Place of Birth - Province"
            value={
              (memberDetails?.placeOfBirthProvince as iGenericLookUpObj)
                .description
            }
          />
          <MNKeyValuePair
            keyText="Place of Birth - Municipality / City"
            value={
              (memberDetails?.placeOfBirthMunicipality as iGenericLookUpObj)
                .description
            }
          />
          {/* Do not remove: Empty element to match responsive layout */}
          <MNKeyValuePair keyText="" value={" "} />
        </div>
      </div>
    </div>
  );
};

export default PersonalInfoCard;
