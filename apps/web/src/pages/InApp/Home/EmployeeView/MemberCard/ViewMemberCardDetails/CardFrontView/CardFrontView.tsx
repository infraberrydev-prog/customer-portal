import { IonImg, IonLabel } from "@ionic/react";
import find from "lodash/find";
import isEmpty from "lodash/isEmpty";
import "./CardFrontView.scss";
//import eSignature from "assets/genericPNG/e-sig.png";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import philSysPng from "assets/genericPNG/philSys.png";
import philHealthLogo from "assets/genericPNG/phil-health-logo.png";
// import QRCode from "assets/genericPNG/MediflexQR.png";
import { VerifiedIcon } from "assets/index";
//import { useAuthStore } from "stores/global/auth";
import { useMemberData } from "../../provider";
import { formatContactNumber } from "../../../../../../../utils/global";
import { iMemberLinkedId } from "../../../../../../../types/User/users";
import { VERIFY_IDS_CONFIG } from "../../../../../../../types/Global/constants";

const CardFrontView = () => {
  //  const { authUser } = useAuthStore();
  const memberData = useMemberData();
  const isVerifiedIds = memberData.verifiedIds.length != 0;
  const isVerifiedPhic =
    isVerifiedIds &&
    !isEmpty(
      find(
        memberData.verifiedIds,
        (id: iMemberLinkedId) =>
          id.type === VERIFY_IDS_CONFIG.philHealthId.id && id.isVerified
      )
    );
  const isVerifiedNatId = false;
  // NOTE: Temporarily removed national ID. TODO: Uncomment this when National ID is decided.
  // const isVerifiedNatId =
  //   isVerifiedIds &&
  //   !isEmpty(
  //     find(
  //       memberData.verifiedIds,
  //       (id: iMemberLinkedId) =>
  //         id.type === VERIFY_IDS_CONFIG.nationalId.id && id.isVerified
  //     )
  //   );

  return (
    <div className="vmc-details-body">
      <IonLabel className="vmc-details-title">Personal Information</IonLabel>
      <div className="cf-fields mn-flex wrap">
        <div className="col-6">
          <KeyValuePair keyText="Gender" value={memberData.gender} />
        </div>
        <div className="col-6">
          <KeyValuePair
            keyText="Date of Birth"
            value={memberData.dateOfBirth}
          />
        </div>
      </div>

      <div className="mn-flex wrap">
        <KeyValuePair
          keyText="Street Address"
          // value={memberData.streetAddress}
          className="cf-fields"
          value="Street Address Street Address Street Address Street Address Street Address Street Address"
        />
      </div>

      <div className="cf-fields mn-flex wrap">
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

      <div className="cf-fields mn-flex wrap">
        <div className="col-6">
          <KeyValuePair keyText="Province" value={memberData.province} />
        </div>
        <div className="col-6">
          <KeyValuePair keyText="ZIP Code" value={memberData.zipCode} />
        </div>
      </div>

      <div className="cf-fields mn-flex wrap">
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
      </div>
      <div className="verification-cntr">
        <div className="e-signature-cntr">
          <IonImg className="e-sign-photo" src={memberData.eSign} />

          <div className="e-sign-label">E-signature of Member</div>
        </div>
        <div className="verify-images">
          {isVerifiedNatId && (
            <div className="verified-card">
              <IonImg className="verified-card-view-img" src={philSysPng} />
              <VerifiedIcon className="verified-icon" />
            </div>
          )}
          {isVerifiedPhic && (
            <div className="verified-card">
              <IonImg className="verified-card-view-img" src={philHealthLogo} />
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
  );
};

export default CardFrontView;
