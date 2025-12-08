import "./MNViewCardDetails.scss";
import { Fragment, useRef, useState } from "react";
import { IonImg } from "@ionic/react";
import { useBreakpoint } from "utils/global";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import { renderImgOrientation } from "./renderImgOrientation";
import { ReferralCards, MediflexCard, PayorCard, OtherCards } from "pages/InApp/Home/EmployeeView/provider";
import { CardTypes } from "components/MNStackedCard/MNStackedCard";
import ReferralCard from "pages/InApp/Home/EmployeeView/ReferralCard/ReferralCard";
import MemberCard from "pages/InApp/Home/EmployeeView/MemberCard/MemberCard";
export interface RenderCardImageParams {
  card: ReferralCards | MediflexCard | PayorCard | OtherCards;
  displayCard: CardTypes;
  index: number;
  zIndex?: number;
  mode?: "stack" | "display";
}

export const RenderCard = ({
  card,
  displayCard,
  index,
  zIndex,
  mode = "display",
}: RenderCardImageParams) => {
  const breakpoint = useBreakpoint();
  const { isOona } = useSubdomainStore();
  const stackIndex = index;
  const topOffset = stackIndex * -10;
  const commonStyle = {
    zIndex,
    top: `${topOffset}px`,
  };
  const appliedStyle = mode === "stack" ? commonStyle : {};
  const stackClass = mode === "stack" ? "stack-card" : "";

  const [imageOrientation, setImageOrientation] = useState<"portrait" | "landscape" | null>(null);
  const imgRef = useRef<HTMLIonImgElement>(null);
  const handleImageLoad = () => {
    renderImgOrientation(imgRef.current, setImageOrientation);
  };
console.log("card: ", card);
  if (displayCard === "ReferralCard") {
    const c = card as ReferralCards;
    return (
      <Fragment key={index}>
        <div
          className={`referral-card-container ${breakpoint} ${stackClass}`}
          style={appliedStyle}
        >
          <ReferralCard data={c} type="card" />
        </div>
      </Fragment>
    );
  }

  if (displayCard === "MemberCard" && (card as MediflexCard).idCardType === "mediflex") {
    const c = card as MediflexCard;
    return (
      <Fragment key={index}>
        <div
          className={`mediflex-card-container ${breakpoint} ${stackClass}`}
          style={appliedStyle}
        >
          <MemberCard
            data={{
              nameOnCard: c.nameOnCard,
              cardNumber: c.cardNumber,
              accountType: displayCard,
              cardLogo: c.cardAsset.logo,
              cardBackground: c.cardAsset.background,
              cardWatermark: c.cardAsset.watermark,
              employmentCompany: c.employmentCompany,
            }}
            mode="widget"
            type={c.idCardType}
          />
        </div>
      </Fragment>
    );
  }

  if (displayCard === "MemberCard" && (card as PayorCard).idCardType !== "mediflex") {
    const c = card as PayorCard;
    return (
      <Fragment key={index}>
        <div
          className={`payor-card-content ${breakpoint} ${stackClass} ${
            isOona ? "isOona" : ""
          }`}
          style={appliedStyle}
        >
          <MemberCard
            data={{
              nameOnCard: c.nameOnCard,
              cardNumber: c.cardNumber,
              principalName: c.principalName,
              policyNumber: c.policyNumber,
              accountType: c.accountType,
              cardLogo: c.cardAsset.logo,
              cardBackground: c.cardAsset.background,
              cardWatermark: c.cardAsset.watermark,
              employmentCompany:
                c.accountType === "Principal"
                  ? c.nameOnCard
                  : c.principalName,
              idCardType: c.idCardType,
            }}
            mode="widget"
            type={c.idCardType}
          />
        </div>
      </Fragment>
    );
  }

  if (displayCard === "OtherCard") {
    const c = card as OtherCards;
    return (
      <Fragment key={index}>
        <div
          className={`other-card-container ${breakpoint} ${stackClass} ${imageOrientation}`}
          style={appliedStyle}
        >
          <IonImg 
            className="mdeflex-other-card" 
            src={c.frontIdUrl} 
            ref={imgRef}
            onIonImgDidLoad={handleImageLoad}
          />
        </div>
      </Fragment>
    );
  }

  return null;
};
