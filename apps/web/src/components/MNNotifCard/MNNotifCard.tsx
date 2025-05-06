import { IonIcon, IonLabel } from "@ionic/react";
import { informationCircleOutline } from "ionicons/icons";
import { FC } from "react";

interface MNNotifCardProps {
  notifMsg: string;
  notifType: "error" | "warning" | "info" | "default";
}

const MNNotifCard: FC<MNNotifCardProps> = ({ notifMsg, notifType }) => {
  return (
    <div className={`mn-notif-container ${notifType}`}>
      <IonIcon
        className="mn-notif-icon"
        src={informationCircleOutline}
        color="danger"
      />
      <IonLabel>{notifMsg}</IonLabel>
    </div>
  );
};

export default MNNotifCard;
