import { useState } from "react";
import { IonLabel, IonIcon, IonButton } from "@ionic/react";
import { ellipse, eyeOffOutline, eyeOutline } from "ionicons/icons";
import { formatCurrency } from "utils/lib/common";
import "./MNWalletWidget.scss";

export interface IMNWalletWidget {
  type: "currency" | "card";
  value: string;
  label?: string;
  indicator?: boolean;
  indicatorLabel?: string;
}

const MNWalletWidget = ({
  label,
  type,
  value,
  indicator,
  indicatorLabel,
}: IMNWalletWidget) => {
  const [isVisible, setIsVisible] = useState(true);

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  const formatCardNumber = (value: string, hidden?: boolean) => {
    return hidden ? value.replace(/[\d]/g, "*") : value;
  };

  return (
    <div className="mn-wallet-widget mn-card secondary mn-flex column gap-8">
      {label && <IonLabel class="mn-wallet-widget-label">{label}</IonLabel>}

      {indicatorLabel && indicator && (
        <div className="mn-wallet-widget-indicator">
          <IonIcon src={ellipse} color="success" />

          <span className="widget-label-indicator">{indicatorLabel}</span>
        </div>
      )}

      <div className="mn-wallet-widget-container">
        <div className={`mn-wallet-widget-value ${type}`}>
          {type === "currency"
            ? formatCurrency(value, !isVisible)
            : formatCardNumber(value, !isVisible)}
        </div>
        <IonButton
          fill="clear"
          color="medium"
          slot="end"
          onClick={toggleVisibility}
        >
          <IonIcon
            className="mn-wallet-widget-icon"
            icon={isVisible ? eyeOutline : eyeOffOutline}
          />
        </IonButton>
      </div>
    </div>
  );
};

export default MNWalletWidget;
