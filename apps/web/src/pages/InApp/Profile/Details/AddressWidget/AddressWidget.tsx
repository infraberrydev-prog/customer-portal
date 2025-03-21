import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useAuthStore } from "stores/global/auth";

const AddressWidget = () => {
  const { authUser } = useAuthStore();

  return (
    <div className={`mn-flex column gap-8 mn-card card-padding-24`}>
      <div className="mn-flex column gap-16">
        <div className="profile-details-subtitle">Current Address</div>
        <div className="mn-flex content-container wrap gap-8">
          <MNKeyValuePair
            keyText="Street Address"
            value={authUser?.address?.currentAddress?.streetAddress}
          />
          <MNKeyValuePair
            keyText="Province"
            value={authUser?.address?.currentAddress?.province?.description}
          />
          <MNKeyValuePair
            keyText="Municipality / City"
            value={
              authUser?.address?.currentAddress?.cityMunicipality?.description
            }
          />
          <MNKeyValuePair
            keyText="Barangay"
            value={authUser?.address?.currentAddress?.barangay?.description}
          />
        </div>
        <div className="mn-flex content-container wrap gap-8">
          <MNKeyValuePair
            keyText="ZIP Code"
            value={authUser?.address?.currentAddress?.zipCode}
          />
        </div>

        <div className="profile-details-subtitle">Permanent Address</div>

        <div className="mn-flex content-container wrap gap-8">
          <MNKeyValuePair
            keyText="Street Address"
            value={authUser?.address?.permanentAddress?.streetAddress}
          />
          <MNKeyValuePair
            keyText="Province"
            value={authUser?.address?.permanentAddress?.province?.description}
          />
          <MNKeyValuePair
            keyText="Municipality / City"
            value={
              authUser?.address?.permanentAddress?.cityMunicipality?.description
            }
          />
          <MNKeyValuePair
            keyText="Barangay"
            value={authUser?.address?.permanentAddress?.barangay?.description}
          />
        </div>
        <div className="mn-flex content-container wrap gap-8">
          <MNKeyValuePair
            keyText="ZIP Code"
            value={authUser?.address?.permanentAddress?.zipCode}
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

export default AddressWidget;
