import { IonLabel, IonImg } from "@ionic/react";
import "./MemberCard.scss";
import mediflexCard from "assets/banners/mediflexCard.png";
import fxLogo from "assets/genericPNG/FXManufacturingLogo.png";
import QRCode from "assets/genericPNG/MediflexQR.png";
import { useMNDialogStore } from "components/MNDialog/store";
import ViewMemberCardDetails from "./ViewMemberCardDetails/ViewMemberCardDetails";
import { useBreakpoint } from "../../../../../utils/global";

const MemberCard = () => {
  const { showDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();
  return (
    <div
      className={`mediflex-card-content ${breakpoint}`}
      onClick={() => {
        showDialog({
          dialogComponent: <ViewMemberCardDetails />,
          hideCloseBtn: true,
        });
      }}
    >
      <IonImg className="mdeflex-img-bg" src={mediflexCard} />
      <IonImg className="mdeflex-img-company" src={fxLogo} />
      <IonLabel className="member-name">Juan S. Dela Cruz</IonLabel>
      <IonLabel className="member-id">**** **** **** 0098</IonLabel>
      <div className="qr-container">
        <IonImg className="mdeflex-img-qr" src={QRCode} />
      </div>
    </div>
  );
};

export default MemberCard;
