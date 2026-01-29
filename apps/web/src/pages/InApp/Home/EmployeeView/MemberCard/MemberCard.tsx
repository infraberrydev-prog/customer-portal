import "./MemberCard.scss";
import { IonLabel, IonImg } from "@ionic/react";
import { MNIWatermark, CardLogo } from "assets";
// import mediflexCard from "assets/banners/mediflexCard.png";
// import oonaCard from "assets/banners/oonaCard.png";
import { useWindowSize } from "react-use";
import { useBreakpoint } from "../../../../../utils/global";
import { useAuthStore } from "stores/global/auth";
import { includes } from "lodash";
import { formatCardNumberSpace } from "utils/lib/common";
import { MemberDataForm } from "./provider";
import isEmpty from "lodash/isEmpty";
import { IS_DEMO } from "types/Global/constants";

const MemberCard = ({
  data,
  mode,
  type,
}: {
  data: Partial<MemberDataForm>;
  mode?: "widget";
  type?: string;
}) => {
  const { authUser } = useAuthStore();
  const breakpoint = useBreakpoint();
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
        src={data.cardBackground}
      />

      <div
        className={
          type === "OONA"
            ? `mdeflex-img-company-container ${
                IS_DEMO ? "demo" : "oona"
              } ${breakpoint} ${isSmallDevice && "isSmallDevice"}`
            : `mdeflex-img-company-container ${
                IS_DEMO && type !== "mediflex" ? "demo" : ""
              } ${breakpoint}`
        }
      >
        {data.cardLogo && !isEmpty(data.cardLogo) && (
          <IonImg
            className={
              type === "OONA"
                ? `mdeflex-img-company ${
                    IS_DEMO ? "demo" : "oona"
                  } ${breakpoint} ${isSmallestDevice && "isSmallestDevice"}`
                : `mdeflex-img-company ${
                    IS_DEMO && type !== "mediflex" ? "demo" : ""
                  } ${breakpoint}`
            }
            src={data.cardLogo}
          />
        )}
      </div>

      <div className="mdeflex-img-company-container-watermark">
        {authUser &&
        authUser.account &&
        includes(authUser.account.name.toLowerCase(), "medilink") ? (
          <MNIWatermark className="mdeflex-img-company-watermark mniDefault" />
        ) : data.cardWatermark && !isEmpty(data.cardWatermark) ? (
          type !== "OONA" && (
            <IonImg
              className="mdeflex-img-company-watermark"
              src={data.cardWatermark}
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
            {data.cardNumber ? formatCardNumberSpace(data.cardNumber) : "-"}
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
        {type !== "OONA" && !IS_DEMO && (
          <IonLabel className="member-id-company-name">
            {data && data.employmentCompany ? data.employmentCompany : ""}
          </IonLabel>
        )}
        {(type === "OONA" || IS_DEMO) && data?.principalName && (
          <IonLabel
            className={`member-id-company-name principal ${
              type === "OONA" || IS_DEMO ? "oona" : ""
            }`}
          >
            {`PRINCIPAL: ${data?.principalName?.toUpperCase() ?? "-"}`}
          </IonLabel>
        )}
      </div>
    </div>
  );
};

export default MemberCard;
