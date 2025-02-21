import { useState } from "react";
import { IonLabel, IonImg, IonIcon } from "@ionic/react";
import { eyeOffOutline, eyeOutline } from "ionicons/icons";
import "./ViewMemberCardDetails.scss";
import fxLogo from "assets/genericPNG/FXManufacturingLogo.png";
import photoId from "assets/genericPNG/generic-photo-id.png";
import { MNButton } from "components/MNButton/MNButton";
import { MediflexSmallLogo } from "assets/index";
import CardFrontView from "./CardFrontView/CardFrontView";
import CardBackView from "./CardBackView/CardBackView";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";

const ViewMemberCardDetails = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showFrontView, setShowFrontView] = useState(true);
  const cardNumber = "1234 5678 9012 0098";
  const breakpoint = useBreakpoint();
  const { hideDialog } = useMNDialogStore();

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  // Function to mask all but the last 4 digits
  const maskNumber = (text: string) => {
    return text.replace(/\d{4} \d{4} \d{4}/, "**** **** ****");
  };
  return (
    <div className={`card-details-container ${breakpoint}`}>
      <div className={`vmc-details-main-bg `}>
        <div className="vmc-details-cntr">
          <div
            className={`vmc-bg-pattern ${
              !showFrontView && "bg-position-bottom"
            }`}
          />
          <div className="vmc-details-header">
            <IonImg className="vmc-img-company" src={fxLogo} />
            {showFrontView && (
              <>
                <div className="photo-cntr">
                  <IonImg className="vmc-img-photo" src={photoId} />
                </div>
                <IonLabel className="vmc-member-name">
                  Juan S. Dela Cruz
                </IonLabel>
                <IonLabel className="vmc-member-id">
                  <span>{isVisible ? cardNumber : maskNumber(cardNumber)}</span>

                  <IonIcon
                    className="vmc-member-eye-icon"
                    onClick={toggleVisibility}
                    icon={isVisible ? eyeOutline : eyeOffOutline}
                  />
                </IonLabel>
                <IonLabel className="vmc-member-id-label">Mediflex ID</IonLabel>
              </>
            )}
          </div>

          {showFrontView ? <CardFrontView /> : <CardBackView />}

          <div className="vmc-details-footer">
            <MediflexSmallLogo className="verified-icon" />
            <IonLabel className="vmc-member-id-label">
              <span className="vmc-label">Date Issued</span>30-DEC-2024
            </IonLabel>
          </div>
        </div>
        <div className="vmc-member-card-cta">
          <MNButton onClick={() => setShowFrontView(!showFrontView)}>{`Show ${
            !showFrontView ? "Front" : "Back"
          } ID`}</MNButton>
          <MNButton
            onClick={hideDialog}
            fill="outline"
            className={`vmc-member-card-cta-close `}
          >
            Close ID
          </MNButton>
        </div>
      </div>
    </div>
  );
};

export default ViewMemberCardDetails;
