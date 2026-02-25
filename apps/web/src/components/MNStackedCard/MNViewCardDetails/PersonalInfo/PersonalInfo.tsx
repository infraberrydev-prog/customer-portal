import "./PersonalInfo.scss";
import { IonImg, IonLabel } from "@ionic/react";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import { isEmpty } from "lodash";
import { formatContactNumber, useBreakpoint } from "utils/global";
import { formatToTitleCase } from "utils/lib/common";
import { useMemberCardStore } from "pages/InApp/Home/EmployeeView/store";

const PersonalInfo = () => {
  const { idCards } = useMemberCardStore();
    const mediflexData = idCards.memberCards.mediflexCard[0];
  const breakpoint = useBreakpoint();

  return (
    <div className={`mn-vmc-personal-info ${breakpoint}`}>
      <IonLabel className="mn-vmc-details-title">Personal Information</IonLabel>
      <div className="mn-flex fields">
        <div className="col-6">
          <KeyValuePair
            keyText="Gender"
            value={mediflexData.gender || "-"}
          />
        </div>
        <div className="col-6">
          <KeyValuePair
            keyText="Date of Birth"
            value={mediflexData.dateOfBirth || "-"}
          />
        </div>
      </div>
      <div className="mn-flex wrap fields">
        <KeyValuePair
          className="no-ellipsis fields"
          keyText="Street Address"
          value={formatToTitleCase(mediflexData.currStreetAddress) || "-"}
        />
      </div>
      <div className="mn-flex fields">
        <div className="col-6">
          <KeyValuePair
            className="no-ellipsis"
            keyText="Barangay"
            value={mediflexData.currBarangay || "-"}
          />
        </div>
        <div className="col-6">
          <KeyValuePair
            className="no-ellipsis"
            keyText="Municipality / City"
            value={mediflexData.currCityMunicipality || "-"}
          />
        </div>
      </div>
      <div className="mn-flex fields">
        <div className="col-6">
          <KeyValuePair
            className="no-ellipsis"
            keyText="Province"
            value={mediflexData.currProvince || "-"}
          />
        </div>
        <div className="col-6">
          <KeyValuePair
            className="no-ellipsis"
            keyText="Zip Code"
            value={mediflexData.currZipCode || "-"}
          />
        </div>
      </div>
      <div className="mn-flex wrap fields">
        <KeyValuePair
          className="no-ellipsis fields"
          keyText="Email Address"
          value={mediflexData.emailAddress || "-"}
        />
      </div>
      <div className="mn-flex wrap fields">
        <KeyValuePair
          className="no-ellipsis"
          keyText="Mobile Number"
          value={
            formatContactNumber(
              String(mediflexData.mobileNumber) ?? ""
            ) ?? "-"
          }
        />
      </div>
      <div className="verification-cntr">
        {!isEmpty(mediflexData.eSign) && (
          <div className="e-signature-cntr">
            <IonImg
              className="e-sign-photo"
              src={mediflexData.eSign}
            />
            <div className="e-sign-label">E-signature of Member</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PersonalInfo;
