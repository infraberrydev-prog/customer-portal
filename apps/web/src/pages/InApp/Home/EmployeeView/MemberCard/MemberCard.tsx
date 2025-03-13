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
  const memberData = {
    firstName: authUser?.profile.personal.firstName,
    middleName: authUser?.profile.personal.middleName,
    lastName: authUser?.profile.personal.lastName,
    faceUrl: authUser?.biometrics.faceBiometricsUrl || "",
    cardNumber: authUser?.profile.cardInformation.cardNumber || "",
  }

  const maskNumber = (text: string) => {
    return text.replace(/\d{4}\d{4}\d{4}/, "**** **** ****");
  };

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
      <IonLabel className="member-name"> 
        {memberData.firstName}{" "}{memberData.middleName}{" "}{memberData.lastName} 
      </IonLabel>
      <IonLabel className="member-id">
        {maskNumber(memberData.cardNumber)}
      </IonLabel>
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
