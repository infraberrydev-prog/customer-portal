import { IonLabel } from "@ionic/react";
import "./MNKeyValuePair.scss";
import { isEmpty } from "lodash";

export const MNKeyValuePair = ({
  keyText,
  value,
  className,
}: {
  keyText: string;
  value?: string;
  className?: string;
}) => {
  return (
    <div className={`mn-key-pair-container ${className}`}>
      <IonLabel className="mn-key-text mn-ellipsis">{keyText}</IonLabel>
      {isEmpty(value) ? (
        <IonLabel className="mn-not-available">N/A</IonLabel>
      ) : (
        <IonLabel className="mn-key-value mn-ellipsis" title={value}>
          {value}
        </IonLabel>
      )}
    </div>
  );
};
