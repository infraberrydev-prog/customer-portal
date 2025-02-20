import { IonLabel } from "@ionic/react";
import "./KeyValuePair.scss";

export const KeyValuePair = ({
  keyText,
  value,
  className,
}: {
  keyText: string;
  value: string;
  className?: string;
}) => {
  return (
    <div className={`key-pair-container ${className}`}>
      <IonLabel className="mn-key-text mn-ellipsis">{keyText}</IonLabel>
      <IonLabel className="mn-key-value mn-ellipsis" title={value}>{value}</IonLabel>
    </div>
  );
};
