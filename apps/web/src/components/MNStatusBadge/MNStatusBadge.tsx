import "./MNStatusBadge.scss";
import { IonLabel } from "@ionic/react";
import { formatToTitleCase } from "utils/lib/common";

type Props = {
  status: string;
  className?: string;
};

const MNStatusBadge = ({ status, className }: Props) => {
  const statusClass = status?.toLowerCase() ?? "";
  const statusLabel = formatToTitleCase(status);

  return (
    <IonLabel
      className={`mn-status-container ${statusClass} small ${className || ""}`}
    >
      {statusLabel}
    </IonLabel>
  );
};

export default MNStatusBadge;
