import "./MemberCard.scss";
import { IonLabel, IonImg } from "@ionic/react";
import { formatCardNumberSpace, payorConfigByCode } from "utils/lib/common";
import { useWindowSize } from "react-use";
import { DEFAULT_WATERMARK, useBreakpoint } from "utils/global";
import { MediflexCard, PayorCard } from "../provider";

const MemberCard = ({
  data,
  mode,
  type,
}: {
  data: Partial<MediflexCard | PayorCard>;
  mode?: "widget";
  type?: string;
}) => {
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
        src={data.cardAssets?.background}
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
        <IonImg
          className={
            payorConfig.isPayor
              ? `mdeflex-img-company ${payorConfig.cssClass} ${breakpoint} ${
                  isSmallestDevice && "isSmallestDevice"
                }`
              : `mdeflex-img-company ${breakpoint}`
          }
          src={data.cardAssets?.logo}
        />
      </div>
      {data.cardAssets?.watermark && (
        <div className="mdeflex-img-company-container-watermark">
          <IonImg
            className={`mdeflex-img-company-watermark ${
              data.cardAssets?.watermark.includes(DEFAULT_WATERMARK)
                ? "transparent"
                : ""
            }`}
            src={data.cardAssets?.watermark}
          />
        </div>
      )}      
      <div className="widget-member-id-card-info">
        <div className="id-card-number-name-cntnr">
          <IonLabel className={`member-id ${payorConfig.cssClass}`}>
            {data.cardNumber ? formatCardNumberSpace(data.cardNumber) : "-"}
          </IonLabel>
          <IonLabel className="member-id-name">
            {data.nameOnCard?.toUpperCase()}
          </IonLabel>
        </div>
        {!payorConfig.isPayor && (
          <IonLabel className="member-id-company-name">
            {data && (data as MediflexCard).employmentCompany}
          </IonLabel>
        )}
        {payorConfig.isPayor && (data as PayorCard).principalName && (
          <IonLabel
            className={`member-id-company-name principal ${payorConfig.cssClass}`}
          >
            {`PRINCIPAL: ${(data as PayorCard).principalName?.toUpperCase() ?? "-"}`}
          </IonLabel>
        )}
      </div>
    </div>
  );
};

export default MemberCard;
