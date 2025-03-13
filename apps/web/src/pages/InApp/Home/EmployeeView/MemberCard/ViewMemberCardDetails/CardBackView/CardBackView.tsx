import { IonImg, IonLabel } from "@ionic/react";
import "./CardBackView.scss";
//import eSignature from "assets/genericPNG/e-sign-back.png";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import { useAuthStore } from "stores/global/auth";

const CardBackView = () => {
  const { authUser } = useAuthStore();
  const memberData = {
    employeeNumber: authUser?.employmentInformation.employeeId || "",
    employeePosition: authUser?.employmentInformation.position || "",
    dateHired: authUser?.employmentInformation.dateHired || "",
    orgContactNumber: authUser?.employmentInformation.account.orgContactNumber || "",
    orgAddress: [
      authUser?.employmentInformation.account.orgAddress.street || "", //TODO: BE refactor key from "street" to "streetAddress"
      authUser?.employmentInformation.account.orgAddress.barangay.description || "",
      authUser?.employmentInformation.account.orgAddress.cityMunicipality.description || "",
      authUser?.employmentInformation.account.orgAddress.province.description || "",
      authUser?.employmentInformation.account.orgAddress.zipCode || "",
    ].join(", "),
    authorizedESig: authUser?.employmentInformation.account.authorizedESignUrl || "",
    authorizedSignatory: authUser?.employmentInformation.account.authorizedSignatory || "",
    emergencyName: authUser?.emergencyContact.name || "",
    emergencyAddress: authUser?.emergencyContact.address || "",
    emergencyMobileNumber: authUser?.emergencyContact.contactNumber || "",
  }

  return (
    <>
      <div className="vmc-details-body large-margin-top">
        <IonLabel className="vmc-details-title">
          Employment Information
        </IonLabel>
        <div className="mn-flex wrap fields">
          <div className="col-6">
            <KeyValuePair 
              keyText="Employee Number" 
              value={memberData.employeeNumber} 
            />
          </div>
          <div className="col-6">
            <KeyValuePair 
              keyText="Position"
              value={memberData.employeePosition}
            />
          </div>
        </div>

        <div className="mn-flex wrap fields">
          <KeyValuePair 
            keyText="Hire Date" 
            value={memberData.dateHired} 
          />
        </div>

        <div className="mn-flex wrap fields">
          <KeyValuePair
            keyText="Organization Contact Number"
            value={memberData.orgContactNumber}
          />
        </div>

        <div className="mn-flex wrap fields">
          <KeyValuePair
            className="no-ellipsis"
            keyText="Organization Address"
            value={memberData.orgAddress}
          />
        </div>

        <div className="sign-back-cntr">
          <div className="e-signature-cntr">
            <div className="e-sign-label">Authorized Signatory</div>
            <IonImg className="e-sign-back-photo" src={memberData.authorizedESig} />
          </div>
          <IonLabel className="e-sign-name"> {memberData.authorizedSignatory} </IonLabel>
        </div>
      </div>
      <div className="vmc-details-body">
        <IonLabel className="vmc-details-title">
          In case of emergency, please notify:
        </IonLabel>
        <div className="mn-flex wrap fields">
          <KeyValuePair 
            keyText="Full Name" 
            value={memberData.emergencyName}
          />
        </div>
        <div className="mn-flex wrap fields">
          <KeyValuePair
            keyText="Address"
            className="no-ellipsis"
            value={memberData.emergencyAddress}
          />
        </div>
        <div className="mn-flex wrap fields">
          <KeyValuePair 
            keyText="Mobile Number"
            value={memberData.emergencyMobileNumber} 
          />
        </div>
      </div>
    </>
  );
};

export default CardBackView;
