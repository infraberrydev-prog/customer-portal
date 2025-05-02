import { IonLabel, IonImg } from "@ionic/react";
import "./DefaultMDFLXCard.scss";
import mediflexCard from "assets/cards/mediflexCard.png";
// import fxLogo from "assets/genericPNG/FXManufacturingLogo.png";
import QRCode from "assets/genericPNG/MediflexQR.png";
import { useBreakpoint } from "../../../../utils/global";

const DefaultMDFLXCard = () => {
  const breakpoint = useBreakpoint();
  return (
    <div className={`mediflex-card ${breakpoint}`} onClick={() => {}}>
      <IonImg className="mdeflex-img-bg" src={mediflexCard} />
      <div className="mediflex-card-contents">
        {/* TODO: logo of the possible client here - API based */}
        {/* <IonImg className="mediflex-img-company" src={fxLogo} /> */}
        <div className="mn-flex column">
          <IonLabel className="member-name">Juan S. Dela Cruz</IonLabel>
          <IonLabel className="member-id">**** **** **** 0098</IonLabel>
        </div>
        <div className="qr-container">
          <IonImg className="mediflex-img-qr" src={QRCode} />
        </div>
      </div>
    </div>
  );
};

export default DefaultMDFLXCard;
