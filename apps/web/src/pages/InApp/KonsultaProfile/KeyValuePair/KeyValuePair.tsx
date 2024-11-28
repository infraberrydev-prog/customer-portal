import { IonLabel } from "@ionic/react";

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
    <div className={`mn-flex column ${className}`}>
      <IonLabel className="mn-key-text">{keyText}</IonLabel>
      <IonLabel className="mn-key-value">{value}</IonLabel>
    </div>
  );
};
