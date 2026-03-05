import "./MemberAddressInfo.scss";
import { IonLabel } from "@ionic/react";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import { formatContactNumber, useBreakpoint } from "utils/global";
import { formatToTitleCase } from "utils/lib/common";
import { useMemberCardStore } from "pages/InApp/Home/EmployeeView/store";

const MemberAddressInfo = () => {
  const { idCards } = useMemberCardStore();
  const mediflexData = idCards.memberCards.mediflexCard[0];
  const breakpoint = useBreakpoint();

  const MemberInfo = (
    <div className={`mn-vmc-personal-info ${breakpoint}`}>
      <IonLabel className="mn-vmc-details-title">Member Information</IonLabel>
      <div className="mn-flex wrap fields">
        <KeyValuePair
          className="no-ellipsis fields"
          keyText="Email Address"
          value={mediflexData.emailAddress || "-"}
        />
      </div>
      <div className="mn-flex wrap fields">
        <KeyValuePair
          className="no-ellipsis fields"
          keyText="Mobile Number"
          value={formatContactNumber(mediflexData.mobileNumber)}
        />
      </div>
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
      <div className="mn-flex fields">
        <div className="col-6">
          <KeyValuePair
            keyText="Civil Status"
            value={mediflexData.civilStatus || "-"}
          />
        </div>
      </div>
    </div>
  );

  const AddressInfo = (
    <div className={`mn-vmc-personal-info ${breakpoint}`}>
      <IonLabel className="mn-vmc-details-title">Current Address</IonLabel>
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
            keyText="Province"
            value={mediflexData.currProvince || "-"}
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
            keyText="Barangay"
            value={mediflexData.currBarangay || "-"}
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
    </div>
  );

  return {
    MemberInfo,
    AddressInfo
  };
};

export default MemberAddressInfo;

