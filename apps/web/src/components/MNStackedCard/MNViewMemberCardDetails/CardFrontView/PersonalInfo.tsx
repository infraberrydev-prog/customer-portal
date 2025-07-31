import { IonImg, IonLabel } from "@ionic/react";
import { useMemberAccountDetailsStore } from "../../../../pages/InApp/Home/EmployeeView/store";
import { useAuthStore } from "../../../../stores/global/auth";
import { KeyValuePair } from "../../../../pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import { isEmpty } from "lodash";
import { formatContactNumber } from "../../../../utils/global";
import { formatToTitleCase } from "utils/lib/common";

const PersonalInfo = () => {
  const { authUser } = useAuthStore();
  const { memberAccountDetails } = useMemberAccountDetailsStore();

  return (
    <>
      <IonLabel className="mn-vmc-details-title">Personal Information</IonLabel>
      <div className="mn-flex fields">
        <div className="col-6">
          <KeyValuePair
            keyText="Gender"
            value={authUser?.profile?.personal?.gender?.description || "-"}
          />
        </div>
        <div className="col-6">
          <KeyValuePair
            keyText="Date of Birth"
            value={authUser?.profile?.personal?.dateOfBirth || "-"}
          />
        </div>
      </div>
      <div className="mn-flex wrap fields">
        <KeyValuePair
          className="no-ellipsis fields"
          keyText="Street Address"
          value={formatToTitleCase(
            authUser?.address?.currentAddress?.streetAddress
          ) || "-"}
        />
      </div>
      <div className="mn-flex fields">
        <div className="col-6">
          <KeyValuePair
            className="no-ellipsis"
            keyText="Barangay"
            value={
              authUser?.address?.currentAddress?.barangay?.description || "-"
            }
          />
        </div>
        <div className="col-6">
          <KeyValuePair
            className="no-ellipsis"
            keyText="Municipality / City"
            value={
              authUser?.address?.currentAddress?.cityMunicipality
                ?.description || "-"
            }
          />
        </div>
      </div>
      <div className="mn-flex fields">
        <div className="col-6">
          <KeyValuePair
            className="no-ellipsis"
            keyText="Province"
            value={
              authUser?.address?.currentAddress?.province?.description || "-"
            }
          />
        </div>
        <div className="col-6">
          <KeyValuePair
            className="no-ellipsis"
            keyText="Zip Code"
            value={authUser?.address?.currentAddress?.zipCode || "-"}
          />
        </div>
      </div>
      <div className="mn-flex wrap fields">
        <KeyValuePair
          className="no-ellipsis fields"
          keyText="Email Address"
          value={authUser?.profile?.personal?.email || "-"}
        />
      </div>
      <div className="mn-flex wrap fields">
        <KeyValuePair
          className="no-ellipsis"
          keyText="Mobile Number"
          value={
            formatContactNumber(
              String(authUser?.profile?.personal?.contactNumber) ?? ""
            ) ?? "-"
          }
        />
      </div>
      <div className="verification-cntr">
        {!isEmpty(memberAccountDetails?.signature) && (
          <div className="e-signature-cntr">
            <IonImg
              className="e-sign-photo"
              src={memberAccountDetails?.signature}
            />
            <div className="e-sign-label">E-signature of Member</div>
          </div>
        )}
      </div>
    </>
  );
};

export default PersonalInfo;
