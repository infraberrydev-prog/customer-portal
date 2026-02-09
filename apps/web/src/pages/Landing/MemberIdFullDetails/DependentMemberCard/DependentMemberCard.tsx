import "./DependentMemberCard.scss";
import { IonLabel, IonImg } from "@ionic/react";
import { CardLogo } from "assets/index";
import { formatCardNumberSpace, payorConfigByCode } from "utils/lib/common";
import { isEmpty } from "lodash";
import { useWindowSize } from "react-use";
import { DEFAULT_WATERMARK, useBreakpoint } from "utils/global";
import mediflexCard from "assets/banners/mediflexCard.png";
import oonaCard from "assets/banners/oonaCard.png";
import { useSubdomainValidator } from "utils/hooks/useSubdomainValidator";

export interface iDependentMemberCardProps {
  account_number: string;
  accountName: string;
  account_type: string;
  policyNumber: string;
  card_number: string;
  coverage_end_date: string;
  coverage_start_date: string;
  dateIssued: string;
  faceUrl: string;
  cardLogo: string;
  max_coverage_limit: string;
  name: string;
  plan: {
    code: string;
    description: string;
    addOn: string;
  };
  relationship: string;
  watermarkLogoUrl: string;
  principalName: string;
  type: string;
  cardBackground: string;
}

const DependentMemberCard = ({
  dependentData,
}: {
  dependentData: iDependentMemberCardProps;
}) => {
  const { validSubDomain } = useSubdomainValidator();
  const breakpoint = useBreakpoint();
  const { width } = useWindowSize();
  const isSmallestDevice = width == 360;

  const maskNumber = (text: string) => {
    return text.replace(
      /(\d{4})[- ]?(\d{4})[- ]?(\d{4})[- ]?/,
      "**** **** **** "
    );
  };

  const payorConfig = payorConfigByCode(dependentData?.type ?? "");

  return (
    <div
      className={`member-card-content ${breakpoint} ${payorConfig.cssClass}`}
    >
      <IonImg
        className={`mdeflex-img-bg ${payorConfig.cssClass}`}
        src={
          dependentData.cardBackground
            ? dependentData.cardBackground
            : dependentData.type === "OONA"
            ? oonaCard
            : mediflexCard
        }
      />
      <div className="mdeflex-img-company-container">
        {dependentData.cardLogo && !isEmpty(dependentData.cardLogo) && (
          <IonImg
            className={
              payorConfig.isPayor
                ? `mdeflex-img-company ${payorConfig.cssClass} ${breakpoint} ${
                    isSmallestDevice && "isSmallestDevice"
                  }`
                : `mdeflex-img-company ${breakpoint}`
            }
            src={dependentData.cardLogo}
          />
        )}
      </div>

      <div className="mdeflex-img-company-container-watermark">
        {dependentData && dependentData.watermarkLogoUrl
          ? !payorConfig.isPayor && (
              <IonImg
                className={`mdeflex-img-company-watermark ${
                  dependentData.watermarkLogoUrl.includes(DEFAULT_WATERMARK)
                    ? "transparent"
                    : ""
                }`}
                src={dependentData.watermarkLogoUrl}
              />
            )
          : !payorConfig.isPayor && (
              <CardLogo className="mdeflex-img-company-watermark placeholder" />
            )}
      </div>
      <div className="copy-member-id-card-info">
        <div className="copy-member-cntnr">
          <IonLabel className={`copy-member-id ${payorConfig.cssClass}`}>
            {validSubDomain
              ? formatCardNumberSpace(String(dependentData?.card_number))
              : maskNumber(String(dependentData?.card_number))}
          </IonLabel>
          <IonLabel className="copy-member-id-name dependent-name">
            {dependentData?.name.toUpperCase()}
          </IonLabel>
        </div>
        <IonLabel className="copy-member-id-name mn-ellipsis">
          {payorConfig.isPayor ? "" : dependentData?.accountName}
        </IonLabel>
        {payorConfig.isPayor && (
          <IonLabel
            className={`copy-member-id-name mn-ellipsis principal ${payorConfig.cssClass}`}
          >
            {`PRINCIPAL: ${dependentData.principalName?.toUpperCase()}`}
          </IonLabel>
        )}
      </div>
    </div>
  );
};

export default DependentMemberCard;
