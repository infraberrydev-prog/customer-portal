import { IonChip, IonLabel, IonIcon } from "@ionic/react";
import "./MemberCardDialog.scss";
import {
  CareSpanLogo,
  HeaderLogo,
  KppLogo,
  TaguigLogo,
} from "../../../../../assets";
import { closeOutline } from "ionicons/icons";
import { useMNDialogStore } from "components/MNDialog/store";
import QRCode from "react-qr-code";

const MemberCardDialog = () => {
  const { setIsOpen } = useMNDialogStore();
  const konsultaID = "12312"; // todo BE integration
  return (
    <div className="kpp-member-digital-id">
      <div className="kpp-member-digital-id-cntr">
        <div className="id-member-digital-header">
          <IonIcon
            src={closeOutline}
            className="close-btn"
            onClick={() => setIsOpen(false)}
            size="large"
          />
        </div>
        <div className="digital-member-qr-cntr">
          <div className="digital-member-qr">
            <div className="digital-member-qr-content">
              <QRCode
                value={konsultaID}
                className="summary-qr-code"
                size={256}
                style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                viewBox={`0 0 256 256`}
              />
            </div>
            <div className="digital-member-qr-footer">
              <KppLogo />
              <IonLabel>ID No. {konsultaID}</IonLabel>
            </div>
          </div>
        </div>

        <div className="id-member-digital-details">
          <div className="id-details">
            <IonLabel className="id-name">Juan Dela Cruz</IonLabel>
            <IonChip className="id-status-tag ion-no-margin ion-no-padding">
              Member
            </IonChip>
            <div className="id-member-details-cntr">
              <div className="mn-flex item-center column">
                <IonLabel className="id-number-label">
                  PhilHealth Number
                </IonLabel>
                <IonLabel className="id-number">09-918274891-5</IonLabel>
              </div>
              <div className="mn-flex item-center column">
                <IonLabel className="id-number-label">
                  Konsulta Package Provider
                </IonLabel>
                <IonLabel className="id-number">MyHealth - Venice</IonLabel>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="id-member-digital-card-logos">
        <TaguigLogo width={42} />
        <CareSpanLogo />
        <HeaderLogo className="id-mediflex-logo" />
      </div>
    </div>
  );
};

export default MemberCardDialog;
