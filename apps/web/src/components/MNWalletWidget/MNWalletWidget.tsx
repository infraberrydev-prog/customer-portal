import { useState } from "react";
import { IonLabel, IonIcon, IonButton } from "@ionic/react";
import { ellipse, eyeOffOutline, eyeOutline } from "ionicons/icons";
import { formatCurrency } from "utils/lib/common";
import "./MNWalletWidget.scss";
import { Link } from "react-router-dom";

export interface IMNWalletWidget {
  type: "currency" | "card";
  value: string;
  label?: string;
  description?: string;
  indicator?: boolean;
  indicatorColor?: "success" | "warning";
  indicatorLabel?: string;
  enableToggleHiddenValue?: boolean;
  redirectButtonLink?: string;
  redirectButtonLabel?: string;
  hasBgColor?: boolean;
}

const MNWalletWidget = ({
  label,
  type,
  value,
  indicator,
  indicatorColor,
  description,
  indicatorLabel,
  enableToggleHiddenValue,
  redirectButtonLink,
  redirectButtonLabel,
  hasBgColor,
}: IMNWalletWidget) => {
  const [isVisible, setIsVisible] = useState(true);

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  const formatCardNumber = (value: string, hidden?: boolean) => {
    return hidden ? value.replace(/[\d]/g, "*") : value;
  };

  return (
    <div className={`mn-wallet-widget mn-card secondary mn-flex column ${hasBgColor ? 'mn-gradient-bg' : ''}`}>
      {label && <IonLabel className="mn-wallet-widget-label">{label}</IonLabel>}

      <div>
        {indicatorLabel && indicator && (
          <div className="mn-wallet-widget-indicator">
            <IonIcon src={ellipse} color={indicatorColor || "success"} />

            <span className="widget-label-indicator">{indicatorLabel}</span>
          </div>
        )}

        <div className="mn-wallet-widget-container">
          <div className={`mn-wallet-widget-value ${type}`}>
            {type === "currency"
              ? formatCurrency(value, !isVisible) // TODO: PHILG-5225 - BE should give currency
              : formatCardNumber(value, !isVisible)}
          </div>
          {enableToggleHiddenValue && (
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
          )}
        </div>
      </div>
      {description && (
        <IonLabel className="mn-wallet-widget-desc">{description}</IonLabel>
      )}
      {redirectButtonLabel && redirectButtonLink && (
        <div className="mn-wallet-widget-redirect-link">
          <Link to={redirectButtonLink}>{redirectButtonLabel}</Link>
        </div>
      )}
    </div>
  );
};

export default MNWalletWidget;
