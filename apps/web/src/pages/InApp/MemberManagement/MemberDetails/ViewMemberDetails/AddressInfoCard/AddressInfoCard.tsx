import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import "./AddressInfoCard.scss";
import { useMemberManagementStore } from "../../../store";
import { shallow } from "zustand/shallow";
import { iGenericLookUpObj } from "../../../../../../types/Global/global";

const AddressInfoCard = () => {
  const [memberDetails] = useMemberManagementStore(
    (store) => [store.memberDetails],
    shallow
  );

  if (!memberDetails) return;

  return (
    <div className={`mn-flex column gap-8 mn-card card-padding-24`}>
      <div className="mn-flex column gap-16">
        <div className="profile-details-subtitle">Current Address</div>
        <div className="mn-flex between wrap gap-8">
          <MNKeyValuePair
            keyText="Street Address"
            value={memberDetails.currentStreetAddress}
          />
          <MNKeyValuePair
            keyText="Province"
            value={
              (memberDetails.currentProvince as iGenericLookUpObj).description
            }
          />
          <MNKeyValuePair
            keyText="Municipality / City"
            value={
              (memberDetails.currentMunicipality as iGenericLookUpObj)
                .description
            }
          />
          <MNKeyValuePair
            keyText="Barangay"
            value={
              (memberDetails.currentBarangay as iGenericLookUpObj).description
            }
          />
        </div>
        <div className="mn-flex between wrap gap-8">
          <MNKeyValuePair
            keyText="ZIP Code"
            value={memberDetails.currentZipCode}
          />
        </div>

        <div className="profile-details-subtitle">Permanent Address</div>

        <div className="mn-flex between wrap gap-8">
          <MNKeyValuePair
            keyText="Street Address"
            value={memberDetails.permanentStreetAddress}
          />
          <MNKeyValuePair
            keyText="Province"
            value={
              (memberDetails.permanentProvince as iGenericLookUpObj).description
            }
          />
          <MNKeyValuePair
            keyText="Municipality / City"
            value={
              (memberDetails.permanentMunicipality as iGenericLookUpObj)
                .description
            }
          />
          <MNKeyValuePair
            keyText="Barangay"
            value={
              (memberDetails.permanentBarangay as iGenericLookUpObj).description
            }
          />
        </div>
        <div className="mn-flex between wrap gap-8">
          <MNKeyValuePair
            keyText="ZIP Code"
            value={memberDetails.permanentZipCode}
          />
        </div>
      </div>

      <p className="mm-view-note">
        To update this member's profile information, kindly send us an email to
        mediflex_contactus@medilink.ph
      </p>
    </div>
  );
};

export default AddressInfoCard;
