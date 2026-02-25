import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useAuthStore } from "stores/global/auth";
import { IonCheckbox } from "@ionic/react";
import { iAddress } from "types/User/users";
import { useBreakpoint } from "utils/global";
import "./AddressWidget.scss";
import { formatToTitleCase } from "utils/lib/common";
import { isEmpty } from "lodash";

const AddressWidget = () => {
  const breakpoint = useBreakpoint();
  const { authUser } = useAuthStore();

  const isSameAddress = (
    current: iAddress | undefined,
    permanent: iAddress | undefined
  ): boolean => {
    if (!current || !permanent) return false;

    return (
      current.streetAddress === permanent.streetAddress &&
      current.province?.code === permanent.province?.code &&
      current.cityMunicipality?.code === permanent.cityMunicipality?.code &&
      current.barangay?.code === permanent.barangay?.code &&
      current.zipCode === permanent.zipCode
    );
  };
  return (
    <div
      className={`mn-flex column gap-8 mn-card card-padding-24 address-widget-container ${breakpoint}`}
    >
      <div className="address-widget mn-flex column gap-16">
        <div className="profile-details-subtitle">Current Address</div>
        <div className="address-widget-grid">
          <MNKeyValuePair
            keyText="Street Address"
            value={formatToTitleCase(
              authUser?.address?.currentAddress?.streetAddress
            )}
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

          <MNKeyValuePair
            keyText="ZIP Code"
            value={authUser?.address?.currentAddress?.zipCode}
          />
          <MNKeyValuePair keyText="" value={" "} />
        </div>
        {!isEmpty(authUser?.employmentInformation) 
          ? isSameAddress(
              authUser?.address?.currentAddress,
              authUser?.address?.permanentAddress
          ) ? (
            <div className="profile-details-permanent-address">
              <div className="profile-details-subtitle">Permanent Address</div>
              <div className="address-same">
                <IonCheckbox
                  className="mn-checkbox"
                  mode="md"
                  checked={true}
                  disabled={true}
                  role="mn-checkbox"
                  labelPlacement="end"
                />{" "}
                Same as current address
              </div>
            </div>
          ) : (
            <>
              <div className="profile-details-subtitle">Permanent Address</div>
              <div className="address-widget-grid">
                <MNKeyValuePair
                  keyText="Street Address"
                  value={formatToTitleCase(
                    authUser?.address?.permanentAddress?.streetAddress
                  )}
                />
                <MNKeyValuePair
                  keyText="Province"
                  value={
                    authUser?.address?.permanentAddress?.province?.description
                  }
                />
                <MNKeyValuePair
                  keyText="Municipality / City"
                  value={
                    authUser?.address?.permanentAddress?.cityMunicipality
                      ?.description
                  }
                />
                <MNKeyValuePair
                  keyText="Barangay"
                  value={
                    authUser?.address?.permanentAddress?.barangay?.description
                  }
                />
                <MNKeyValuePair
                  keyText="ZIP Code"
                  value={authUser?.address?.permanentAddress?.zipCode}
                />
              </div>
            </>
          ):(
          <></>
        )}
      </div>

      <p className="mm-view-note">
        To update this member's profile information, kindly send us an email to
        mediflex_contactus@medilink.ph
      </p>
    </div>
  );
};

export default AddressWidget;
