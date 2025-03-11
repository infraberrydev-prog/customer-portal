import { IonImg, IonLabel } from "@ionic/react";
import "./CardFrontView.scss";
import eSignature from "assets/genericPNG/e-sig.png";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import philSysPng from "assets/genericPNG/philSys.png";
import philHealthLogo from "assets/genericPNG/phil-health-logo.png";
// import QRCode from "assets/genericPNG/MediflexQR.png";
import { VerifiedIcon } from "assets/index";

const CardFrontView = () => {
  return (
    <div className="vmc-details-body">
      <IonLabel className="vmc-details-title">Personal Information</IonLabel>
      <div className="mn-flex wrap fields">
        <div className="col-6">
          <KeyValuePair keyText="Gender" value="Male" />
        </div>
        <div className="col-6">
          <KeyValuePair keyText="Date of Birth" value="16-JUN-1985" />
        </div>
      </div>

      <div className="mn-flex wrap fields">
        <KeyValuePair
          keyText="Street Address"
          value="42 Bukidon St., Bago Bantay"
        />
      </div>

      <div className="mn-flex wrap fields">
        <div className="col-6">
          <KeyValuePair keyText="Barangay" value="Ramon Magsaysay" />
        </div>
        <div className="col-6">
          <KeyValuePair keyText="Municipality / City" value="Taguig City" />
        </div>
      </div>

      <div className="mn-flex wrap fields">
        <div className="col-6">
          <KeyValuePair keyText="Province" value="Metro Manila" />
        </div>
        <div className="col-6">
          <KeyValuePair keyText="ZIP Code" value="1227" />
        </div>
      </div>

      <div className="mn-flex wrap fields">
        <div className="col-6">
          <KeyValuePair
            keyText="Email Address"
            value="juandelacruz@gmail.com"
          />
        </div>
        <div className="col-6">
          <KeyValuePair keyText="Mobile Number " value="+63 939 474 2344" />
        </div>
      </div>
      <div className="verification-cntr">
        <div className="e-signature-cntr">
          <IonImg className="e-sign-photo" src={eSignature} />

          <div className="e-sign-label">E-signature of Member</div>
        </div>
        <div className="verify-images">
          <div className="verified-card">
            <IonImg className="verified-card-view-img" src={philSysPng} />
            <VerifiedIcon className="verified-icon" />
          </div>
          <div className="verified-card">
            <IonImg className="verified-card-view-img" src={philHealthLogo} />
            <VerifiedIcon className="verified-icon" />
          </div>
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
