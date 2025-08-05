import { IonLabel, IonImg } from "@ionic/react";
import isEmpty from "lodash/isEmpty";
// import QRCode from "react-qr-code";
import "./MemberCard.scss";
// import mediflexCard from "assets/banners/mediflexCard.png";
// import oonaCard from "assets/banners/oonaCard.png";
// import { useMNDialogStore } from "components/MNDialog/store";
// import ViewMemberCardDetails from "./ViewMemberCardDetails/ViewMemberCardDetails";
import { useBreakpoint } from "../../../../../utils/global";
// import ROUTES_URL from "routes/constants/routes";
import { useAuthStore } from "stores/global/auth";
// import { useMemberData } from "./provider";
import { MNIWatermark, CardLogo } from "../../../../../assets";
import { includes } from "lodash";
import { MemberDataForm } from "./provider";
import {
  //formatCardNumber,
  formatCardNumberSpace,
  // formatToTitleCase,
} from "utils/lib/common";
// import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import { useWindowSize } from "react-use";

// const APP_URL = import.meta.env.VITE_APP_URL;

const MemberCard = ({
  data,
  mode,
  type,
}: {
  data: Partial<MemberDataForm>;
  mode?: "widget";
  type?: string;
}) => {
  // const { showDialog } = useMNDialogStore();
  const { authUser } = useAuthStore();
  // const memberData = useMemberData();
  const breakpoint = useBreakpoint();
  // const { isOona } = useSubdomainStore();
  const { width } = useWindowSize();
  const isSmallDevice = width <= 375;
  const isSmallestDevice = width == 360;

  // const maskNumber = (text: string) => {
  //   return text && !isEmpty(text)
  //     ? text.replace(/(\d{4})[- ]?(\d{4})[- ]?(\d{4})[- ]?/, "**** **** **** ")
  //     : "";
  // };

  return (
    <div
      className={`mediflex-card-content ${breakpoint} ${mode} ${
        type === "OONA" ? "isOona" : ""
      }`}
    >
      <IonImg
        className={`mdeflex-img-bg ${type === "OONA" ? "isOona" : ""}`}
        // src={isOona ? oonaCard : mediflexCard}
        src={data.cardBackground}
      />

      <div
        className={
          type === "OONA"
            ? `mdeflex-img-company-container oona ${breakpoint} ${
                isSmallDevice && "isSmallDevice"
              }`
            : `mdeflex-img-company-container ${breakpoint} `
        }
      >
        {data.cardLogo && !isEmpty(data.cardLogo) && (
          <IonImg
            className={
              type === "OONA"
                ? `mdeflex-img-company oona ${breakpoint} ${
                    isSmallestDevice && "isSmallestDevice"
                  }`
                : `mdeflex-img-company ${breakpoint} `
            }
            src={data.cardLogo}
          />
        )}
      </div>

      <div className="mdeflex-img-company-container-watermark">
        {authUser &&
        authUser.account && // TODO HARD CODED - refactor this PHILG-2677, BE will return a watermark logo url
        includes(authUser.account.name.toLowerCase(), "medilink") ? (
          <MNIWatermark className="mdeflex-img-company-watermark mniDefault" />
        ) : data.watermarkLogoUrl && !isEmpty(data.watermarkLogoUrl) ? (
          type !== "OONA" && (
            <IonImg
              className="mdeflex-img-company-watermark"
              src={data.watermarkLogoUrl}
            />
          )
        ) : data.cardLogo && !isEmpty(data.cardLogo) ? (
          type !== "OONA" && (
            <IonImg
              className="mdeflex-img-company-watermark"
              src={data.cardLogo}
            />
          )
        ) : (
          type !== "OONA" && (
            <CardLogo className="mdeflex-img-company-watermark placeholder" />
          )
        )}
      </div>

      <div className="widget-member-id-card-info">
        <div className="id-card-number-name-cntnr">
          <IonLabel
            className={type === "OONA" ? "member-id oona" : "member-id"}
          >
            {data.cardNumber
              ? type === "OONA"
                ? formatCardNumberSpace(data.showID ?? data.cardNumber)
                : data.cardNumber
              : "-"}
          </IonLabel>
          <IonLabel className="member-id-name">
            {/* {formatToTitleCase(data.firstName)}{" "}
            {`${
              data.middleName
                ? `${formatToTitleCase(data.middleName?.charAt(0))}.`
                : ""
            }`}{" "}
            {formatToTitleCase(data.lastName)} */}
            {data.nameOnCard?.toUpperCase()}
          </IonLabel>
        </div>
        {type !== "OONA" && (
          <IonLabel className="member-id-company-name">
            {data && data.employmentCompany ? data.employmentCompany : ""}
          </IonLabel>
        )}
        {type === "OONA" &&
          (data?.accountType === "Dependent" ||
            authUser?.accountDetails?.accountType === "Dependent") && (
            <IonLabel
              className={`member-id-company-name principal ${
                type === "OONA" ? "oona" : ""
              }`}
            >
              {`PRINCIPAL: ${data?.principalName?.toUpperCase() ?? "-"}`}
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
