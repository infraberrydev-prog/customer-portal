import { IonLabel, IonImg } from "@ionic/react";
import "./MemberCard.scss";
import mediflexCard from "assets/banners/mediflexCard.png";
import { useBreakpoint } from "utils/global";
import { CardLogo, MNIWatermark } from "assets/index";
import { FC } from "react";

export interface iDependentMemberCardProps {
  dependentData: {
    name: string;
    card_number: string;
    account_number: string;
    coverage_start_date: string;
    coverage_end_date: string;
    plan_type: string;
    max_coverage_limit: string;
    account_type: string;
    relationship: string;
  };
}

const MemberCard: FC<iDependentMemberCardProps> = ({ dependentData }) => {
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
        {/* TODO: Fetch logoUrl once BE is done. */}
        {/* {dependentData.logoUrl && !isEmpty(dependentData.logoUrl) ? (
          <IonImg className="mdeflex-img-company" src={dependentData.logoUrl} />
        ) : (
          <CardLogo className="mdeflex-img-company placeholder" />
        )} */}
        <CardLogo className="mdeflex-img-company placeholder" />
      </div>

      <div className="mdeflex-img-company-container-watermark">
        {/* TODO: Fetch watermarkLogoUrl OR logoUrl once BE is done. */}
        <MNIWatermark className="mdeflex-img-company-watermark mniDefault" />
        {/* <CardLogo className="mdeflex-img-company-watermark placeholder" /> */}
      </div>
      <div className="member-id-card-info">
        <IonLabel className="member-id">
          {maskNumber(String(dependentData?.card_number))}
        </IonLabel>
        <IonLabel className="member-id-name">{dependentData?.name}</IonLabel>
      </div>
    </div>
  );
};

export default MemberCard;
