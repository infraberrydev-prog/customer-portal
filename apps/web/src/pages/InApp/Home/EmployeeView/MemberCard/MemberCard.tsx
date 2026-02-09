import "./MemberCard.scss";
import { IonLabel, IonImg } from "@ionic/react";
import { MNIWatermark, CardLogo } from "assets";
// import mediflexCard from "assets/banners/mediflexCard.png";
// import oonaCard from "assets/banners/oonaCard.png";
import { useWindowSize } from "react-use";
import { DEFAULT_WATERMARK, useBreakpoint } from "utils/global";
import { useAuthStore } from "stores/global/auth";
import { includes } from "lodash";
import { formatCardNumberSpace, payorConfigByCode } from "utils/lib/common";
import { MemberDataForm } from "./provider";
import isEmpty from "lodash/isEmpty";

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

  const payorConfig = payorConfigByCode(type ?? "");

  return (
    <div
      className={`mediflex-card-content ${breakpoint} ${mode} ${payorConfig.cssClass}`}
    >
      <IonImg
        className={`mdeflex-img-bg ${payorConfig.cssClass}`}
        src={data.cardBackground}
      />

      <div
        className={
          payorConfig.isPayor
            ? `mdeflex-img-company-container ${
                payorConfig.cssClass
              } ${breakpoint} ${isSmallDevice && "isSmallDevice"}`
            : `mdeflex-img-company-container ${breakpoint}`
        }
      >
        {data.cardLogo && !isEmpty(data.cardLogo) && (
          <IonImg
            className={
              payorConfig.isPayor
                ? `mdeflex-img-company ${payorConfig.cssClass} ${breakpoint} ${
                    isSmallestDevice && "isSmallestDevice"
                  }`
                : `mdeflex-img-company ${breakpoint}`
            }
            src={data.cardLogo}
          />
        )}
      </div>

      <div className="mdeflex-img-company-container-watermark">
        {authUser &&
        authUser.account &&
        includes(authUser.account.name.toLowerCase(), "medilink") ? (
          <MNIWatermark className="mdeflex-img-company-watermark" />
        ) : data.cardWatermark && !isEmpty(data.cardWatermark) ? (
          !payorConfig.isPayor && (
            <IonImg
              className={`mdeflex-img-company-watermark ${
                data.cardWatermark.includes(DEFAULT_WATERMARK)
                  ? "transparent"
                  : ""
              }`}
              src={data.cardWatermark}
            />
          )
        ) : data.cardLogo && !isEmpty(data.cardLogo) ? (
          !payorConfig.isPayor && (
            <IonImg
              className="mdeflex-img-company-watermark"
              src={data.cardLogo}
            />
          )
        ) : (
          !payorConfig.isPayor && (
            <CardLogo className="mdeflex-img-company-watermark placeholder" />
          )
        )}
      </div>

      <div className="widget-member-id-card-info">
        <div className="id-card-number-name-cntnr">
          <IonLabel className={`member-id ${payorConfig.cssClass}`}>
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
        {!payorConfig.isPayor && (
          <IonLabel className="member-id-company-name">
            {data && data.employmentCompany ? data.employmentCompany : ""}
          </IonLabel>
        )}
        {payorConfig.isPayor && data?.principalName && (
          <IonLabel
            className={`member-id-company-name principal ${payorConfig.cssClass}`}
          >
            {`PRINCIPAL: ${data?.principalName?.toUpperCase() ?? "-"}`}
          </IonLabel>
        )}
      </div>
    </div>
  );
};

export default MemberCard;
