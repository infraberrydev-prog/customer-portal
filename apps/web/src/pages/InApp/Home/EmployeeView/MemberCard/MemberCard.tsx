import { IonLabel, IonImg } from "@ionic/react";
import { useState, useEffect } from "react";
import isEmpty from "lodash/isEmpty";
// import QRCode from "react-qr-code";
import "./MemberCard.scss";
import mediflexCard from "assets/banners/mediflexCard.png";
import { useMNDialogStore } from "components/MNDialog/store";
import ViewMemberCardDetails from "./ViewMemberCardDetails/ViewMemberCardDetails";
import { useBreakpoint } from "../../../../../utils/global";
// import ROUTES_URL from "routes/constants/routes";
// import { useAuthStore } from "stores/global/auth";
import { useMemberData } from "./provider";
import { SiteLogo } from "../../../../../assets";
import { MedilinkWatermark } from "../../../../../assets";

// const APP_URL = import.meta.env.VITE_APP_URL;

const MemberCard = () => {
  const { showDialog } = useMNDialogStore();
  //const { authUser } = useAuthStore();
  const memberData = useMemberData();
  const breakpoint = useBreakpoint();
  const [watermarkLogo, setWatermarkLogo] = useState<JSX.Element>(<SiteLogo className="mdeflex-img-company-watermark placeholder" />);
console.log("memberData: ", memberData);

  const logo = memberData.logoUrl
  useEffect(() => {
    if (logo === "https://mediflex-upload.s3.ap-southeast-1.amazonaws.com/Organization_18/Logos/medilinklogo.jpg") {
      setWatermarkLogo(<MedilinkWatermark className="mdeflex-img-company-watermark placeholder" />);
    } else if (!logo) {
      setWatermarkLogo(<IonImg className="mdeflex-img-company-watermark" src={memberData.logoUrl}/>);
    }
  }, [logo]);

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

      <div className="mdeflex-img-company-container">
        {memberData.logoUrl && !isEmpty(memberData.logoUrl) ? (
          <IonImg className="mdeflex-img-company" src={memberData.logoUrl} />
        ) : (
          <SiteLogo className="mdeflex-img-company placeholder" />
        )}
      </div>

      <div className="mdeflex-img-company-container-watermark">
        {memberData.logoUrl && !isEmpty(memberData.logoUrl) ? (
          watermarkLogo
        ) : (
          <SiteLogo className="mdeflex-img-company-watermark placeholder" />
        )}
      </div>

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
