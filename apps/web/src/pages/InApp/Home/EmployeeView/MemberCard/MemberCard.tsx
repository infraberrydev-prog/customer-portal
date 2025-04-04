import { IonLabel, IonImg } from "@ionic/react";
// import QRCode from "react-qr-code";
import "./MemberCard.scss";
import mediflexCard from "assets/banners/mediflexCard.png";
import logoPlaceHolder from "assets/genericPNG/mediflex-card-id-placeholder2.png";
import { useMNDialogStore } from "components/MNDialog/store";
import ViewMemberCardDetails from "./ViewMemberCardDetails/ViewMemberCardDetails";
import { useBreakpoint } from "../../../../../utils/global";
// import ROUTES_URL from "routes/constants/routes";
//import { useAuthStore } from "stores/global/auth";
import { useMemberData } from "./provider";

// const APP_URL = import.meta.env.VITE_APP_URL;

const MemberCard = () => {
  const { showDialog } = useMNDialogStore();
  //const { authUser } = useAuthStore();
  const memberData = useMemberData();
  const breakpoint = useBreakpoint();

  const maskNumber = (text: string) => {
    return text.replace(
      /(\d{4})[- ]?(\d{4})[- ]?(\d{4})[- ]?/,
      "**** **** **** "
    );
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
      <IonImg className="mdeflex-img-bg-logo" src={logoPlaceHolder} />

      <div className="mdeflex-img-company-container">
        {memberData.logoUrl && (
          <IonImg className="mdeflex-img-company" src={memberData.logoUrl} />
        )}
          <IonImg className="mdeflex-img-company" src={logoPlaceHolder} />
      </div>

      {/* <IonLabel className="member-name">
        {memberData.firstName}{" "}
        {`${
          memberData.middleName ? `${memberData.middleName?.charAt(0)}.` : ""
        }`}{" "}
        {memberData.lastName}
      </IonLabel> */}
      <div className="member-id-card-info">
        <IonLabel className="member-id">
          {maskNumber(memberData.cardNumber)}
        </IonLabel>
        <IonLabel className="member-id-name">
          {memberData.firstName}{" "}
          {`${
            memberData.middleName ? `${memberData.middleName?.charAt(0)}.` : ""
          }`}{" "}
          {memberData.lastName}
        </IonLabel>
      </div>
      {/* <div className="qr-container">
        <div className="mdeflex-img-qr">
          <QRCode
            value={`${APP_URL}${ROUTES_URL.member.certificate
              .replace(/^\//, "")
              .replace(":id", memberData.id || "")}`}
            size={50}
            style={{ height: "auto", maxWidth: "100%" }}
            viewBox={`0 0 50 50`}
          />
        </div>
      </div> */}
    </div>
  );
};

export default MemberCard;
