import "./MNMaintenanceBanner.scss";
import { IonIcon, IonLabel } from "@ionic/react";
import { alertCircleOutline } from "ionicons/icons";
import { SUPPORT_CONTACT_EMAIL, SUPPORT_CONTACT_NUM } from "utils/global";
// TODO: Add parameters on the date & time as given by API (upon integration)
const MNMaintenanceBanner = () => {
  return (
    <div className="maintenance-warning">
      <div className="warning-msg mn-flex row item-center gap-16">
        <IonIcon src={alertCircleOutline} className="warning-icon" />
        <IonLabel>
          <div className="label-content spacing">
            Heads up! We are conducting a scheduled maintenance on{" "}
            <span className="label-highlight">11-AUG-2025</span>, from{" "}
            <span className="label-highlight">
              12:00 am - 2:00 am PHT {"(UTC+8)"}
            </span>
            . Thanks for your patience.
          </div>
          <div className="label-content">
            For LOA and reimbursement concerns, email{" "}
            <span className="label-highlight">{SUPPORT_CONTACT_EMAIL}</span> or
            call <span className="label-highlight">{SUPPORT_CONTACT_NUM}</span>.
          </div>
        </IonLabel>
      </div>
    </div>
  );
};

export default MNMaintenanceBanner;
