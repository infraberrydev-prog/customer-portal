import "./MNViewCardDetails.scss";
import { useState, Fragment } from "react";
import { IonImg, IonIcon } from "@ionic/react";
import {
  chevronForward,
  chevronBack,
  closeOutline,
  repeatOutline,
} from "ionicons/icons";
import { MNButton } from "components/MNButton/MNButton";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";
import { mediflexCard, otherCards, payorCard, referralCards, stackCards } from "pages/InApp/Home/EmployeeView/provider";
import { isEmpty } from "lodash";
import { IS_DEMO, DEMO_THUMBNAIL } from "../../../types/Global/constants";
import genericThumbnail from "assets/genericPNG/generic-thumbnail.png";
import genericOonaThumbnail from "assets/genericPNG/generic-oona-thumbnail.png";
import genericMetrodentalThumbnail from "assets/genericPNG/generic-metrodental-thumbnail.png";
import ReferralCard from "pages/InApp/Home/EmployeeView/ReferralCard/ReferralCard";
import MediflexCard from "./MediflexCard/MediflexCard";
import PayorCard from "./PayorCard/PayorCard";

const MNViewCardDetails = ({
  cards,
  initialIndex,
}: {
  cards: stackCards[];
  initialIndex?: number;
}) => {
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const [selectedThumbnail, setSelectedThumbnail] = useState(initialIndex ?? 1);
  const breakpoint = useBreakpoint();
  const { hideDialog } = useMNDialogStore();

  const toggleFlip = (index: number) => {
    setFlippedCards((prev) => ({
      ...prev,
      [index]: !(prev[index] ?? true),
    }));
  };

  const { referralCard = [], memberCard, otherCard = [] } = cards[0] || {};
  const formattedCards = [
    ...(!isEmpty(referralCard) ? referralCard : []),
    ...(!isEmpty(memberCard?.mediflexCard) ? [memberCard.mediflexCard] : []),
    ...(!isEmpty(memberCard?.payorCard) ? memberCard.payorCard : []),  
    ...otherCard,
  ];

  const isFlipped = flippedCards[selectedThumbnail - 1] ?? true;
  const currentCard = formattedCards[selectedThumbnail - 1];

  const displayCard = () => {
    if (currentCard.type === "MemberCard") {
      if ("idCardType" in currentCard && currentCard.idCardType === "mediflex") {
        return (
          <div className={`mn-main-card-details-container ${breakpoint}`}>
            <div className={`mn-vmc-details-main-bg `}>
              <MediflexCard card={currentCard as mediflexCard} isFlipped={isFlipped} />
              <MNButton
                className="member-card-flip-btn ion-no-margin"
                onClick={() => toggleFlip(selectedThumbnail - 1)}
              >
                <IonIcon src={repeatOutline} />
                &nbsp; Flip ID
              </MNButton>
            </div>
          </div>
        );
      } else {
        return (
          <div className={`mn-main-card-details-container ${breakpoint}`}>
            <div className={`mn-vmc-details-main-bg `}>
              <PayorCard card={currentCard as payorCard} />
            </div>
          </div>
        )
      }
    } else if (currentCard.type === "OtherCard") {
      const displayCard = currentCard as otherCards;
      return (
        <div className={`mn-card-image-container ${breakpoint}`}>
          <div className="img-id-flip-container">
            <IonImg
              className="mn-card-image-content"
              src={
                isFlipped || !displayCard.backIdUrl
                  ? displayCard.frontIdUrl
                  : displayCard.backIdUrl
              }
              title={"image"}
              onClick={() => {}}
            />
            {displayCard.backIdUrl && (
              <MNButton
              onClick={() => toggleFlip(selectedThumbnail - 1)}
              className="id-img-flip-btn"
            >
              <IonIcon src={repeatOutline} />
              &nbsp; Flip ID
            </MNButton>
            )}
          </div>
        </div>
      )
    } else if (currentCard.type === "ReferralCard") {
      const displayCard = currentCard as referralCards;
      return (
        <ReferralCard
          data={{
            name: displayCard.nameOnCard,
            brandName: displayCard.brandName || "",
            display: "card",
          }}
        />
      )      
    }
  }

  return (
    <div className={`mn-main-card-parent-container ${breakpoint}`}>
      <IonIcon
        src={closeOutline}
        className={`mn-close-card ${
          selectedThumbnail > 1 ? "other-card-close" : ""
        }`}
        onClick={hideDialog}
      />
      <IonIcon
        src={chevronBack}
        className={`mn-prev-card ${selectedThumbnail > 1 ? "other-card" : ""} ${
          !(formattedCards.length > 1) ? "disabled" : ""
        }`}
        onClick={() => {
          if (formattedCards.length > 1 && selectedThumbnail > 1) {
            setSelectedThumbnail(selectedThumbnail - 1);
          }
        }}
      />
      {displayCard()}
      <IonIcon
        src={chevronForward}
        className={`mn-next-card ${selectedThumbnail > 1 ? "other-card" : ""} ${
          !(formattedCards.length > 1) ? "disabled" : ""
        }`}
        onClick={() => {
          if (formattedCards.length > 1 && selectedThumbnail < formattedCards.length) {
            setSelectedThumbnail(selectedThumbnail + 1);
          }
        }}
      />
      <div
        className={`mn-card-thumbnail ${
          selectedThumbnail > 1 ? "other-card-thumbnail" : ""
        }`}
      >
        {formattedCards.map((card, index) => (    // TO DO: Once refactored by BE, dynamically call "cardAsset.thumbnail"
          <Fragment key={index}>
            {card.type === "MemberCard" || card.type === "DependentCard" || card.type === "ReferralCard" ? (
              <div
                className={`mn-medicard-thumbnail-card ${
                  selectedThumbnail - 1 === index ? "active-thumbnail" : ""
                } ${cards.length >= 5 && "smallest"}`}
                onClick={() => {
                  setSelectedThumbnail(index + 1);
                  setFlippedCards((prev) => ({
                    ...prev,
                    [index]: prev[index] !== undefined ? prev[index] : true,
                  }));
                }}
              >
                {(card as payorCard).idCardType?.toLowerCase() === "oona" ? (
                  <>
                    <IonImg
                      src={
                        IS_DEMO
                          ? DEMO_THUMBNAIL
                          : genericOonaThumbnail
                      }
                    />
                  </>
                ) : (card as payorCard).idCardType?.toLowerCase() === "metrodental" ? 
                (
                  <IonImg src={genericMetrodentalThumbnail} />
                 ):(
                  <>
                    <IonImg 
                      src={
                        IS_DEMO
                          ? DEMO_THUMBNAIL 
                          : genericThumbnail
                      }
                    />
                  </>
                )}
              </div>
            ) : !isEmpty(formattedCards) && (
              <IonImg
                className={`mn-mdeflex-other-card ${
                  selectedThumbnail - 1 === index ? "active-thumbnail" : ""
                } ${cards.length >= 5 && "smallest"}`}
                src={(card as otherCards).frontIdUrl}
                onClick={() => {
                  setSelectedThumbnail(index + 1);
                  if (!((card as otherCards).backIdUrl)) {
                    setFlippedCards((prev) => ({
                      ...prev,
                      [index]: prev[index] !== undefined ? prev[index] : true,
                    }));
                  }
                }}
              />
            )}
          </Fragment>
        ))}
      </div>
    </div>
  );
};

export default MNViewCardDetails;
