import { IonImg, IonLabel } from "@ionic/react";
import "./CardBackView.scss";
import eSignature from "assets/genericPNG/e-sign-back.png";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";

const CardBackView = () => {
  return (
    <>
      <div className="vmc-details-body large-margin-top">
        <IonLabel className="vmc-details-title">
          Employment Information
        </IonLabel>
        <div className="mn-flex wrap fields">
          <div className="col-6">
            <KeyValuePair keyText="Employee Number" value="F133008" />
          </div>
          <div className="col-6">
            <KeyValuePair keyText="Position" value="Machine Operator" />
          </div>
        </div>

        <div className="mn-flex wrap fields">
          <KeyValuePair keyText="Hire Date" value="05-MAR-2024" />
        </div>

        <div className="mn-flex wrap fields">
          <KeyValuePair
            keyText="Organization Contact Number"
            value="(632) 8779-6566"
          />
        </div>

        <div className="mn-flex wrap fields">
          <KeyValuePair
            className="no-ellipsis"
            keyText="Organization Address"
            value="4th Floor, Equicom Center, Zapote cor Mascardo St., Makati City, 3308"
          />
        </div>

        <div className="sign-back-cntr">
          <div className="e-signature-cntr">
            <div className="e-sign-label">Authorized Signatory</div>
            <IonImg className="e-sign-back-photo" src={eSignature} />
          </div>
          <IonLabel className="e-sign-name">Jane Velasquez</IonLabel>
        </div>
      </div>
      <div className="vmc-details-body">
        <IonLabel className="vmc-details-title">
          In case of emergency, please notify:
        </IonLabel>
        <div className="mn-flex wrap fields">
          <KeyValuePair keyText="Full Name" value="Juana Santos Dela Cruz" />
        </div>
        <div className="mn-flex wrap fields">
          <KeyValuePair
            keyText="Address"
            className="no-ellipsis"
            value="42 Bukidon St., Bago Bantay, Metro Manila, Taguig City, Ramon Magsaysay, 1227"
          />
        </div>
        <div className="mn-flex wrap fields">
          <KeyValuePair keyText="Mobile Number" value="+63 939 422 1234" />
        </div>
      </div>
    </>
  );
};

export default CardBackView;
