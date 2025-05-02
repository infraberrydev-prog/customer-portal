import { IonLabel, IonImg } from "@ionic/react";
import isEmpty from "lodash/isEmpty";
// import QRCode from "react-qr-code";
import "./MemberCard.scss";
import mediflexCard from "assets/banners/mediflexCard.png";
// import { useMNDialogStore } from "components/MNDialog/store";
// import ViewMemberCardDetails from "./ViewMemberCardDetails/ViewMemberCardDetails";
import { useBreakpoint } from "../../../../../utils/global";
// import ROUTES_URL from "routes/constants/routes";
import { useAuthStore } from "stores/global/auth";
import { useMemberData } from "./provider";
import { MNIWatermark, CardLogo } from "../../../../../assets";
import { includes } from "lodash";
//import MNViewMemberCardDetails from "components/MNStackedCard/MNViewMemberCardDetails/MNViewMemberCardDetails";

// const APP_URL = import.meta.env.VITE_APP_URL;

const MemberCard = () => {
  // const { showDialog } = useMNDialogStore();
  const { authUser } = useAuthStore();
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
      // onClick={() => {
      //   showDialog({
      //     dialogComponent: <ViewMemberCardDetails />,
      //     hideCloseBtn: true,
      //   });
      // }}
    >
      <IonImg className="mdeflex-img-bg" src={mediflexCard} />

      <div className="mdeflex-img-company-container">
        {memberData.logoUrl && !isEmpty(memberData.logoUrl) ? (
          <IonImg className="mdeflex-img-company" src={memberData.logoUrl} />
        ) : (
          <CardLogo className="mdeflex-img-company placeholder" />
        )}
      </div>

      <div className="mdeflex-img-company-container-watermark">
        {authUser &&
        authUser.employmentInformation.account && // TODO HARD CODED - refactor this PHILG-2677, BE will return a watermark logo url
        includes(
          authUser.employmentInformation.account.name.toLowerCase(),
          "medilink"
        ) ? (
          <MNIWatermark className="mdeflex-img-company-watermark mniDefault" />
        ) : memberData.watermarkLogoUrl &&
          !isEmpty(memberData.watermarkLogoUrl) ? (
          <IonImg
            className="mdeflex-img-company-watermark"
            src={memberData.watermarkLogoUrl}
          />
        ) : memberData.logoUrl && !isEmpty(memberData.logoUrl) ? (
          <IonImg
            className="mdeflex-img-company-watermark"
            src={memberData.logoUrl}
          />
        ) : (
          <CardLogo className="mdeflex-img-company-watermark placeholder" />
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
