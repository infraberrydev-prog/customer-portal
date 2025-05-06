import { IonImg, IonLabel } from "@ionic/react";
import find from "lodash/find";
import isEmpty from "lodash/isEmpty";
import "./CardFrontView.scss";
// import eSignature from "assets/genericPNG/e-sig.png";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import philSysPng from "assets/genericPNG/philSys.png";
import philHealthLogo from "assets/genericPNG/phil-health-logo.png";
// import QRCode from "assets/genericPNG/MediflexQR.png";
import { VerifiedIcon } from "assets/index";
//import { useAuthStore } from "stores/global/auth";
import { /*useMemberData,*/ MemberDataForm } from "pages/InApp/Home/EmployeeView/MemberCard/provider";
// import { formatContactNumber } from "utils/global";
import { useAuthStore } from "stores/global/auth";
import { iMemberLinkedId } from "types/User/users";
import { VERIFY_IDS_CONFIG } from "types/Global/constants";
import QRCode from "react-qr-code";
import ROUTES_URL from "routes/constants/routes";

const APP_URL = import.meta.env.VITE_APP_URL;

const CardFrontView = ({ data } : { data: MemberDataForm }) => {
  const { authUser } = useAuthStore();
  //const memberData = useMemberData();
  const isVerifiedIds = data.verifiedIds.length != 0;
  const isVerifiedPhic =
    isVerifiedIds &&
    !isEmpty(
      find(
        data.verifiedIds,
        (id: iMemberLinkedId) =>
          id.type === VERIFY_IDS_CONFIG.philHealthId.id && id.isVerified
      )
    );
  const isVerifiedNatId = false;

  return (
    <>
      <div className="mn-vmc-details-body">
        <div className="mn-vmc-qr-card">
          <QRCode
            value={`${APP_URL}${ROUTES_URL.member.certificate
              .replace(/^\//, "")
              .replace(":id", data.id)}`}
            className="summary-qr-code"
            size={144}
            style={{ height: "auto", maxWidth: "100%" }}
            viewBox={`0 0 144 144`}
          />
        </div>
        <IonLabel className="mn-vmc-details-title">Member Information</IonLabel>
        <div className="mn-flex wrap fields">
          <div className="col-6">
            <KeyValuePair keyText="Gender" value={data.gender} />
          </div>
          <div className="col-6">
            <KeyValuePair
              keyText="Date of Birth"
              value={data.dateOfBirth}
            />
          </div>
        </div>

        {/* <div className="mn-flex wrap fields">
        <KeyValuePair
          keyText="Street Address"
          value={memberData.streetAddress}
        />
      </div>

      <div className="mn-flex wrap fields">
        <div className="col-6">
          <KeyValuePair keyText="Barangay" value={memberData.barangay} />
        </div>
        <div className="col-6">
          <KeyValuePair
            keyText="Municipality / City"
            value={memberData.cityMunicipality}
          />
        </div>
      </div>

      <div className="mn-flex wrap fields">
        <div className="col-6">
          <KeyValuePair keyText="Province" value={memberData.province} />
        </div>
        <div className="col-6">
          <KeyValuePair keyText="ZIP Code" value={memberData.zipCode} />
        </div>
      </div>

      <div className="mn-flex wrap fields">
        <div className="col-6">
          <KeyValuePair
            keyText="Email Address"
            value={memberData.emailAddress}
          />
        </div>
        <div className="col-6">
          <KeyValuePair
            keyText="Mobile Number "
            value={String(formatContactNumber(memberData.mobileNumber))}
          />
        </div>
      </div> */}
        <div className="verification-cntr">
          {!isEmpty(data.eSign) && (
            <div className="e-signature-cntr">
              <IonImg className="e-sign-photo" src={data.eSign} />
              <div className="e-sign-label">E-signature of Member</div>
            </div>
          )}
          <div className="verify-images">
            {isVerifiedNatId && (
              <div className="verified-card">
                <IonImg className="verified-card-view-img" src={philSysPng} />
                <VerifiedIcon className="verified-icon" />
              </div>
            )}
            {isVerifiedPhic && (
              <div className="verified-card">
                <IonImg
                  className="verified-card-view-img"
                  src={philHealthLogo}
                />
                <VerifiedIcon className="verified-icon" />
              </div>
            )}
            {/* 
          <div className="verified-card">
            <IonImg className="verified-card-view-qr" src={QRCode} />
          </div> */}
          </div>
        </div>
      </div>
      <div className="mn-vmc-details-body">
        <div className="mn-flex wrap fields">
          <KeyValuePair
            keyText="Account Number"
            value={"AA-09768905-70799-07"}
          />
        </div>

        <div className="mn-flex wrap fields">
          <div className="col-6">
            <KeyValuePair keyText="Coverage Start Date" value={"05-JAN-2025"} />
          </div>
          <div className="col-6">
            <KeyValuePair keyText="Coverage End Date" value={"05-JAN-2026"} />
          </div>
        </div>

        <div className="mn-flex wrap fields">
          <div className="col-6">
            <KeyValuePair keyText="Plan Type" value={"Standard"} />
          </div>
          <div className="col-6">
            <KeyValuePair
              keyText="Maximum Coverage Limit"
              value={"₱ 250,000.00"}
            />
          </div>
        </div>

        <div className="mn-flex wrap fields">
          <div className="col-6">
            <KeyValuePair keyText="Account Type" value={"Primary"} />
          </div>
          <div className="col-6">
            <KeyValuePair keyText="Hire Date" value={"05-JUL-2024"} />
          </div>
        </div>
        <div className="mn-flex wrap fields">
          <div className="col-6">
            <KeyValuePair
              keyText="Organization Name"
              value={authUser?.employmentInformation.account.name || '--'}
            />
          </div>
        </div>
        <div className="mn-flex wrap fields">
          <div className="col-6">
            <KeyValuePair
              keyText="Dependents"
              value={'Johnny S. Dela Cruz'}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default CardFrontView;
