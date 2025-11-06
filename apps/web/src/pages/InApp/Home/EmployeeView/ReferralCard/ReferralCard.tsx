import "./ReferralCard.scss";
import { IonLabel, IonImg } from "@ionic/react";
import mediflexCard from "assets/banners/mediflexCard.png";
import { useWindowSize } from "react-use";
import { useBreakpoint } from "../../../../../utils/global";
import { useReferralsStore } from "pages/InApp/Shop/store";

interface ReferralCardDetails {
  name: string;
  brandName: string;
  display: "stack" | "card";
}

const ReferralCard = ({ data }: { data: ReferralCardDetails }) => {
  const breakpoint = useBreakpoint();
  const { width } = useWindowSize();
  const isSmallestDevice = width == 360;
  const { updatedBrandsList } = useReferralsStore();

  const logo = updatedBrandsList?.find(
    (brand) => brand.name.toLowerCase() === data.brandName?.toLowerCase())?.logo;

  const watermark = updatedBrandsList?.find(
    (brand) => brand.name.toLowerCase() === data.brandName?.toLowerCase())?.logo;

  return (
    <div className={`referral-card-content ${breakpoint} ${isSmallestDevice && "isSmallestDevice"}`}>
      <IonImg 
        className={`referral-img-bg`}
        src={mediflexCard}
      />
      <div className={`referral-img-container ${breakpoint}`}>
        {logo && (
          <IonImg
            className={`referral-img ${breakpoint} ${isSmallestDevice && "isSmallestDevice"}`}
            src={logo}
          />
        )}
      </div>
      <div className="referral-img-container-watermark">
        <IonImg
          className="referral-img-watermark"
          src={watermark}
        />
      </div>
      <div className="widget-member-id-card-info">
        <div className="id-card-number-name-cntnr">
          <IonLabel className="member-id-name">
            {data.name?.toUpperCase()}
          </IonLabel>
        </div>        
        <IonLabel className={`member-id-company-name rep`}>
          AUTHORIZED REPRESENTATIVE
        </IonLabel>
      </div>
    </div>
  );
};

export default ReferralCard;
