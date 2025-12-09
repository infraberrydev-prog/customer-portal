import "./ReferralCard.scss";
import { IonLabel, IonImg } from "@ionic/react";
import { useWindowSize } from "react-use";
import { useBreakpoint } from "utils/global";
import { ReferralCards } from "../provider";

const ReferralCard = ({ 
  data,
  type = "view",
}: { 
  data: ReferralCards,
  type: "card" | "view",
}) => {
  const breakpoint = useBreakpoint();
  const { width } = useWindowSize();
  const isSmallestDevice = width == 360;

  return (
    <div className={`referral-card-content ${breakpoint} ${isSmallestDevice && "isSmallestDevice"} ${type}`}>
      <IonImg 
        className={`referral-img-bg`}
        src={data.payor.cardBackground}
      />
      <div className={`referral-img-container ${breakpoint}`}>
        {data.payor.cardLogo && (
          <IonImg
            className={`referral-img ${breakpoint} ${isSmallestDevice && "isSmallestDevice"}`}
            src={data.payor.cardLogo}
          />
        )}
      </div>
      {/* TODO: uncomment once BE adjusts input to have complete card assets */}
      {/* <div className="referral-img-container-watermark">
        <IonImg
          className="referral-img-watermark"
          src={data.payor.cardLogo}
        />
      </div> */}
      <div className="widget-member-id-card-info">
        <div className="id-card-number-name-cntnr">
          <IonLabel className="member-id-name">
            {data.payor.name?.toUpperCase()}
          </IonLabel>
        </div>        
        <IonLabel className="member-id-company-name rep">
          AUTHORIZED REPRESENTATIVE
        </IonLabel>
      </div>
    </div>
  );
};

export default ReferralCard;
