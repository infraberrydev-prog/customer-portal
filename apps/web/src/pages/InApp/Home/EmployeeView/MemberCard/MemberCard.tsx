import { IonLabel, IonImg } from "@ionic/react";
import QRCode from "react-qr-code";
import "./MemberCard.scss";
import mediflexCard from "assets/banners/mediflexCard.png";
import fxLogo from "assets/genericPNG/FXManufacturingLogo.png";
import { useMNDialogStore } from "components/MNDialog/store";
import ViewMemberCardDetails from "./ViewMemberCardDetails/ViewMemberCardDetails";
import { useBreakpoint } from "../../../../../utils/global";
import ROUTES_URL from "routes/constants/routes";
import { useAuthStore } from "stores/global/auth";

const APP_URL = import.meta.env.VITE_APP_URL;

const MemberCard = () => {
  const { showDialog } = useMNDialogStore();
  const { authUser } = useAuthStore();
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
        <div className="mdeflex-img-qr">
          <QRCode
            value={`${APP_URL}${ROUTES_URL.member.certificate
              .replace(/^\//, "")
              .replace(":id", authUser?.profile?.id || "")}`}
            size={50}
            style={{ height: "auto", maxWidth: "100%" }}
            viewBox={`0 0 50 50`}
          />
        </div>
      </div>
    </div>
  );
};

export default MemberCard;
