import "./MNViewCardDetails.scss";
import { useState, Fragment, useRef } from "react";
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
import { MediflexCard, OtherCards, PayorCard, ReferralCards, StackCards } from "pages/InApp/Home/EmployeeView/provider";
import { isEmpty } from "lodash";
import { IS_DEMO, DEMO_THUMBNAIL } from "types/Global/constants";
import genericThumbnail from "assets/genericPNG/generic-thumbnail.png";
import genericMediflexThumbnail from "assets/genericPNG/generic-mediflex-thumbnail.png";
import genericOonaThumbnail from "assets/genericPNG/generic-oona-thumbnail.png";
import ReferralCard from "pages/InApp/Home/EmployeeView/ReferralCard/ReferralCard";
import MediflexCardView from "./MediflexCardView/MediflexCardView";
import PayorCardView from "./PayorCardView/PayorCardView";
import { renderImgOrientation } from "./renderImgOrientation";

const MNViewCardDetails = ({
  cards,
  initialIndex,
}: {
  cards: StackCards;
  initialIndex?: number;
}) => {
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const [selectedThumbnail, setSelectedThumbnail] = useState(initialIndex ?? 1);
  const [imageOrientation, setImageOrientation] = useState<"portrait" | "landscape" | null>(null);
  const imgRef = useRef<HTMLIonImgElement>(null);
  const breakpoint = useBreakpoint();
  const { hideDialog } = useMNDialogStore();

  const toggleFlip = (index: number) => {
    setFlippedCards((prev) => ({
      ...prev,
      [index]: !(prev[index] ?? true),
    }));
  };

  const formattedCards = [
    ...(!isEmpty(cards.referralCards) ? cards.referralCards : []),
    ...(!isEmpty(cards.memberCards.mediflexCard) ? cards.memberCards.mediflexCard : []),
    ...(!isEmpty(cards.memberCards.payorCard) ? cards.memberCards.payorCard : []),
    ...(!isEmpty(cards.dependentCards.mediflexCard) ? cards.dependentCards.mediflexCard : []),
    ...(!isEmpty(cards.dependentCards.payorCard) ? cards.dependentCards.payorCard : []),
    ...cards.otherCards,
  ];

  const isFlipped = flippedCards[selectedThumbnail - 1] ?? true;
  const currentCard = formattedCards[selectedThumbnail - 1];

  const handleImageLoad = () => {
    renderImgOrientation(imgRef.current, setImageOrientation);
  };

  const displayCard = () => {
    if (!currentCard) return null;

    if (currentCard.type === "MemberCard") {
      if ("idCardType" in currentCard && currentCard.idCardType === "mediflex") {
        return (
          <div className="mn-main-card-details-container">
            <div className="mn-main-card-details-main-bg">
              <MediflexCardView card={currentCard as MediflexCard} isFlipped={isFlipped} />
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
          <div className="mn-main-card-details-container">
            <div className="mn-main-card-details-main-bg">
              <PayorCardView card={currentCard as PayorCard} />
            </div>
          </div>
        )
      }
    } else if (currentCard.type === "OtherCard") {
      const displayCard = currentCard as OtherCards;
      return (
        <div className="mn-main-card-details-container other-card">
          <div className="mn-main-card-details-main-bg other-card-wrapper">
            <IonImg
              className={`mn-card-image-content ${breakpoint} ${imageOrientation}`}
              src={
                isFlipped || !displayCard.backIdUrl
                  ? displayCard.frontIdUrl
                  : displayCard.backIdUrl
              }
              title={"image"}
              onClick={() => {}}
              ref={imgRef}
              onIonImgDidLoad={handleImageLoad}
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
      const displayCard = currentCard as ReferralCards;
      return (
        <div className="mn-main-card-details-container referral-card">
          <div className="mn-main-card-details-main-bg referral-card-wrapper"></div>
            <ReferralCard
              data={displayCard}
              type={"view"}
            />
        </div>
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
                } ${formattedCards.length >= 5 && "smallest"}`}
                onClick={() => {
                  setSelectedThumbnail(index + 1);
                  setFlippedCards((prev) => ({
                    ...prev,
                    [index]: prev[index] !== undefined ? prev[index] : true,
                  }));
                }}
              >
                {(card as PayorCard).idCardType?.toLowerCase() === "oona" ? (
                  <>
                    <IonImg
                      src={
                        IS_DEMO
                          ? DEMO_THUMBNAIL
                          : genericOonaThumbnail
                      }
                    />
                  </>
                ) : (card as ReferralCards).type === "ReferralCard" ? (
                  <>
                    <IonImg 
                      src={genericThumbnail}
                    />
                  </>
                ):(
                  <IonImg 
                    src={
                      IS_DEMO
                        ? DEMO_THUMBNAIL 
                        : genericMediflexThumbnail
                    }
                  />
                )}
              </div>
            ) : !isEmpty(formattedCards) && (
              <IonImg
                className={`mn-mdeflex-other-card ${
                  selectedThumbnail - 1 === index ? "active-thumbnail" : ""
                } ${formattedCards.length >= 5 && "smallest"}`}
                src={(card as OtherCards).frontIdUrl}
                onClick={() => {
                  setSelectedThumbnail(index + 1);
                  if (!((card as OtherCards).backIdUrl)) {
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
