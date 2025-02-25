import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import "./AddressInfoCard.scss";

const AddressInfoCard = () => {
  return (
    <div className={`mn-flex column gap-8 mn-card card-padding-24`}>
      <div className="mn-flex column gap-16">
        <div className="profile-details-subtitle">Current Address</div>
        <div className="mn-flex wrap gap-8">
          <MNKeyValuePair
            keyText="Street Address"
            value="39 Northgate, Filinvest City"
          />
          <MNKeyValuePair keyText="Province" value="Metro Manila" />
          <MNKeyValuePair
            keyText="Municipality / City"
            value="Muntinlupa City"
          />
          <MNKeyValuePair keyText="Barangay" value="Alabang" />
        </div>
        <div className="mn-flex wrap gap-8">
          <MNKeyValuePair keyText="ZIP Code" value="1781" />
        </div>

        <div className="profile-details-subtitle">Permanent Address</div>

        <div className="mn-flex wrap gap-8">
          <MNKeyValuePair
            keyText="Street Address"
            value="39 Northgate, Filinvest City"
          />
          <MNKeyValuePair keyText="Province" value="Metro Manila" />
          <MNKeyValuePair
            keyText="Municipality / City"
            value="Muntinlupa City"
          />
          <MNKeyValuePair keyText="Barangay" value="Alabang" />
        </div>
        <div className="mn-flex wrap gap-8">
          <MNKeyValuePair keyText="ZIP Code" value="1781" />
        </div>
      </div>

      <p className="mm-view-note">
        To update this member's profile information, kindly send an SDP request
        ticket to mediflex_contactus@medilink.ph
      </p>
    </div>
  );
};

export default AddressInfoCard;
