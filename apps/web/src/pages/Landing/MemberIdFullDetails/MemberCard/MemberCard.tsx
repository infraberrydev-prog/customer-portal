import { IonLabel, IonImg } from "@ionic/react";
import "./MemberCard.scss";
import mediflexCard from "assets/banners/mediflexCard.png";
import { useBreakpoint } from "utils/global";
import { CardLogo } from "assets/index";
import { isEmpty } from "lodash";

export interface iDependentMemberCardProps {
  account_number: string;
  account_name: string;
  account_type: string;
  card_number: string;
  coverage_end_date: string;
  coverage_start_date: string;
  dateIssued: string;
  faceUrl: string;
  logoUrl: string;
  max_coverage_limit: string;
  name: string;
  plan_type: string;
  relationship: string;
  watermarkLogoUrl: string;
}

const MemberCard = ({
  dependentData,
}: {
  dependentData: iDependentMemberCardProps;
}) => {
  const breakpoint = useBreakpoint();

  const maskNumber = (text: string) => {
    return text.replace(
      /(\d{4})[- ]?(\d{4})[- ]?(\d{4})[- ]?/,
      "**** **** **** "
    );
  };

  return (
    <div className={`member-card-content ${breakpoint}`}>
      <IonImg className="mdeflex-img-bg" src={mediflexCard} />
      <div className="mdeflex-img-company-container">
        {dependentData.logoUrl && !isEmpty(dependentData.logoUrl) ? (
          <IonImg className="mdeflex-img-company" src={dependentData.logoUrl} />
        ) : (
          <CardLogo className="mdeflex-img-company placeholder" />
        )}
      </div>

      <div className="mdeflex-img-company-container-watermark">
        {dependentData && dependentData.watermarkLogoUrl ? (
          <IonImg
            className="mdeflex-img-company-watermark"
            src={dependentData.watermarkLogoUrl}
          />
        ) : (
          <CardLogo className="mdeflex-img-company-watermark placeholder" />
        )}
      </div>
      <div className="copy-member-id-card-info">
        <div className="copy-member-cntnr">
          <IonLabel className="copy-member-id">
            {maskNumber(String(dependentData?.card_number))}
          </IonLabel>
          <IonLabel className="copy-member-id-name dependent-name">
            {dependentData?.name}
          </IonLabel>
        </div>
        <IonLabel className="copy-member-id-name mn-ellipsis">
          {dependentData?.account_name}
        </IonLabel>
      </div>
    </div>
  );
};

export default MemberCard;
