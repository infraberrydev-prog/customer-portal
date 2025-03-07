import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useAuthStore } from "stores/global/auth";

const AddressWidget = () => {
  const { authUser } = useAuthStore();

  return (
    <div className={`mn-flex column gap-8 mn-card card-padding-24`}>
      <div className="mn-flex column gap-16">
        <div className="profile-details-subtitle">Current Address</div>
        <div className="mn-flex wrap gap-8">
          <MNKeyValuePair
            keyText="Street Address"
            value={authUser?.address?.currentAddress?.streetAddress || "N/A"}
          />
          <MNKeyValuePair
            keyText="Province"
            value={
              authUser?.address?.currentAddress?.province?.description || "N/A"
            }
          />
          <MNKeyValuePair
            keyText="Municipality / City"
            value={
              authUser?.address?.currentAddress?.cityMunicipality
                ?.description || "N/A"
            }
          />
          <MNKeyValuePair
            keyText="Barangay"
            value={
              authUser?.address?.currentAddress?.barangay?.description || "N/A"
            }
          />
        </div>
        <div className="mn-flex wrap gap-8">
          <MNKeyValuePair
            keyText="ZIP Code"
            value={authUser?.address?.currentAddress?.zipCode || "N/A"}
          />
        </div>

        <div className="profile-details-subtitle">Permanent Address</div>

        <div className="mn-flex wrap gap-8">
          <MNKeyValuePair
            keyText="Street Address"
            value={authUser?.address?.permanentAddress?.streetAddress || "N/A"}
          />
          <MNKeyValuePair
            keyText="Province"
            value={
              authUser?.address?.permanentAddress?.province?.description ||
              "N/A"
            }
          />
          <MNKeyValuePair
            keyText="Municipality / City"
            value={
              authUser?.address?.permanentAddress?.cityMunicipality
                ?.description || "N/A"
            }
          />
          <MNKeyValuePair
            keyText="Barangay"
            value={
              authUser?.address?.permanentAddress?.barangay?.description ||
              "N/A"
            }
          />
        </div>
        <div className="mn-flex wrap gap-8">
          <MNKeyValuePair
            keyText="ZIP Code"
            value={authUser?.address?.permanentAddress?.zipCode || "N/A"}
          />
        </div>
      </div>

      <p className="mm-view-note">
        To update this member's profile information, kindly send an SDP request
        ticket to mediflex_contactus@medilink.ph
      </p>
    </div>
  );
};

export default AddressWidget;
