import { IonLabel } from "@ionic/react";
import "./MNKeyValuePair.scss";

export const MNKeyValuePair = ({
  keyText,
  value,
  className,
}: {
  keyText: string;
  value: string;
  className?: string;
}) => {
  return (
    <div className={`mn-key-pair-container ${className}`}>
      <IonLabel className="mn-key-text mn-ellipsis">{keyText}</IonLabel>
      <IonLabel className="mn-key-value mn-ellipsis" title={value}>{value}</IonLabel>
    </div>
  );
};
