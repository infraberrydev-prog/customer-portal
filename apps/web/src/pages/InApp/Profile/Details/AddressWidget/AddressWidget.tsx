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
            value={authUser?.addresses?.current?.streetAddress || "N/A"}
          />
          <MNKeyValuePair
            keyText="Province"
            value={authUser?.addresses?.current?.province?.description || "N/A"}
          />
          <MNKeyValuePair
            keyText="Municipality / City"
            value={
              authUser?.addresses?.current?.cityMunicipality?.description ||
              "N/A"
            }
          />
          <MNKeyValuePair
            keyText="Barangay"
            value={authUser?.addresses?.current?.barangay?.description || "N/A"}
          />
        </div>
        <div className="mn-flex wrap gap-8">
          <MNKeyValuePair
            keyText="ZIP Code"
            value={authUser?.addresses?.current?.zipCode || "N/A"}
          />
        </div>

        <div className="profile-details-subtitle">Permanent Address</div>

        <div className="mn-flex wrap gap-8">
          <MNKeyValuePair
            keyText="Street Address"
            value={authUser?.addresses?.permanent?.streetAddress || "N/A"}
          />
          <MNKeyValuePair
            keyText="Province"
            value={
              authUser?.addresses?.permanent?.province?.description || "N/A"
            }
          />
          <MNKeyValuePair
            keyText="Municipality / City"
            value={
              authUser?.addresses?.permanent?.cityMunicipality?.description ||
              "N/A"
            }
          />
          <MNKeyValuePair
            keyText="Barangay"
            value={
              authUser?.addresses?.permanent?.barangay?.description || "N/A"
            }
          />
        </div>
        <div className="mn-flex wrap gap-8">
          <MNKeyValuePair
            keyText="ZIP Code"
            value={authUser?.addresses?.permanent?.zipCode || "N/A"}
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
