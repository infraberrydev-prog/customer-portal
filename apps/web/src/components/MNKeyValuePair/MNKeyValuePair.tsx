import { IonLabel } from "@ionic/react";
import "./MNKeyValuePair.scss";
import { isEmpty } from "lodash";

export const MNKeyValuePair = ({
  keyText,
  value,
  className,
  useCustomStyle = false,
}: {
  keyText: string;
  value?: string | React.ReactNode;
  className?: string;
  useCustomStyle?: boolean;
}) => {
  return (
    <div className={`mn-key-pair-container ${className}`}>
      <IonLabel
        className={`mn-ellipsis ${
          useCustomStyle ? "loa-custom-title" : "mn-key-text"
        }`}
      >
        {keyText}
      </IonLabel>
      {isEmpty(value) ? (
        <IonLabel className="mn-not-available">N/A</IonLabel>
      ) : (
        <IonLabel
          className={`mn-ellipsis ${
            useCustomStyle
              ? "mn-text medium mn-font-m loa-custom"
              : "mn-key-value"
          }`}
          title={typeof value === 'string' ? value : undefined}
        >
          {value}
        </IonLabel>
      )}
    </div>
  );
};
