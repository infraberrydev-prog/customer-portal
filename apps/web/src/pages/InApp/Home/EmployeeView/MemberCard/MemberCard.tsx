import { IonLabel, IonImg } from "@ionic/react";
import isEmpty from "lodash/isEmpty";
// import QRCode from "react-qr-code";
import "./MemberCard.scss";
import mediflexCard from "assets/banners/mediflexCard.png";
import oonaCard from "assets/banners/oonaCard.png";
// import { useMNDialogStore } from "components/MNDialog/store";
// import ViewMemberCardDetails from "./ViewMemberCardDetails/ViewMemberCardDetails";
import { useBreakpoint } from "../../../../../utils/global";
// import ROUTES_URL from "routes/constants/routes";
import { useAuthStore } from "stores/global/auth";
// import { useMemberData } from "./provider";
import { MNIWatermark, CardLogo } from "../../../../../assets";
import { includes } from "lodash";
import { MemberDataForm } from "./provider";
import { useMemberAccountDetailsStore } from "../store";
import { formatToTitleCase } from "utils/lib/common";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import { maskNumber, formatCardNumber } from "utils/lib/common";

// const APP_URL = import.meta.env.VITE_APP_URL;

const MemberCard = ({
  data,
  mode,
}: {
  data: Partial<MemberDataForm>;
  mode?: "widget";
}) => {
  // const { showDialog } = useMNDialogStore();
  const { authUser } = useAuthStore();
  // const memberData = useMemberData();
  const breakpoint = useBreakpoint();
  const { memberAccountDetails } = useMemberAccountDetailsStore();
  const { isOona } = useSubdomainStore();

  // const maskNumber = (text: string) => {
  //   return text && !isEmpty(text)
  //     ? text.replace(/(\d{4})[- ]?(\d{4})[- ]?(\d{4})[- ]?/, "**** **** **** ")
  //     : "";
  // };

  return (
    <div className={`mediflex-card-content ${breakpoint} ${mode}`}>
      <IonImg
        className="mdeflex-img-bg"
        src={isOona ? oonaCard : mediflexCard}
      />

      <div className="mdeflex-img-company-container">
        {data.logoUrl && !isEmpty(data.logoUrl) ? (
          <IonImg
            className={
              isOona ? "mdeflex-img-company oona" : "mdeflex-img-company"
            }
            src={data.logoUrl}
          />
        ) : (
          <CardLogo className="mdeflex-img-company placeholder" />
        )}
      </div>

      <div className="mdeflex-img-company-container-watermark">
        {authUser &&
        authUser.account && // TODO HARD CODED - refactor this PHILG-2677, BE will return a watermark logo url
        includes(authUser.account.name.toLowerCase(), "medilink") ? (
          <MNIWatermark className="mdeflex-img-company-watermark mniDefault" />
        ) : data.watermarkLogoUrl && !isEmpty(data.watermarkLogoUrl) ? (
          <IonImg
            className="mdeflex-img-company-watermark"
            src={isOona ? "" : data.watermarkLogoUrl}
          />
        ) : data.logoUrl && !isEmpty(data.logoUrl) ? (
          <IonImg
            className="mdeflex-img-company-watermark"
            src={isOona ? "" : data.logoUrl}
          />
        ) : isOona ? (
          ""
        ) : (
          <CardLogo className="mdeflex-img-company-watermark placeholder" />
        )}
      </div>

      <div className="widget-member-id-card-info">
        <div className="id-card-number-name-cntnr">
          <IonLabel className={isOona ? "member-id oona" : "member-id"}>
            {data.cardNumber
              ? isOona
                ? formatCardNumber(data.cardNumber)
                : maskNumber(data.cardNumber)
              : "-"}
          </IonLabel>
          <IonLabel className="member-id-name">
            {formatToTitleCase(data.firstName)}{" "}
            {`${
              data.middleName
                ? `${formatToTitleCase(data.middleName?.charAt(0))}.`
                : ""
            }`}{" "}
            {formatToTitleCase(data.lastName)}
          </IonLabel>
        </div>
        {!isOona ? (
          <IonLabel className="member-id-company-name">
            {data && data.employmentCompany ? data.employmentCompany : ""}
          </IonLabel>
        ) : (
          ""
        )}
        {authUser?.accountDetails &&
          authUser?.accountDetails?.accountType === "Dependent" && (
            <IonLabel className="member-id-company-name">
              {`Principal: ${
                formatToTitleCase(memberAccountDetails?.principalName) ?? "-"
              }`}
            </IonLabel>
          )}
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
