import "./MNViewCardDetails.scss";
import { useState, Fragment, useRef } from "react";
import { IonImg, IonIcon } from "@ionic/react";
import {
  chevronForward,
  chevronBack,
  closeOutline,
  repeatOutline,
} from "ionicons/icons";
import { isEmpty } from "lodash";
import { renderImgOrientation } from "./renderImgOrientation";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";
import { MediflexCard, OtherCards, PayorCard, ReferralCards, StackCards } from "pages/InApp/Home/EmployeeView/provider";
import { MNButton } from "components/MNButton/MNButton";
import { IS_DEMO, DEMO_THUMBNAIL } from "types/Global/constants";
import genericThumbnail from "assets/genericPNG/generic-thumbnail.png";
import genericMediflexThumbnail from "assets/genericPNG/generic-mediflex-thumbnail.png";
import genericOonaThumbnail from "assets/genericPNG/generic-oona-thumbnail.png";
import ReferralCard from "pages/InApp/Home/EmployeeView/ReferralCard/ReferralCard";
import MediflexCardView from "./MediflexCardView/MediflexCardView";
import PayorCardView from "./PayorCardView/PayorCardView";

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

  const payorThumbnail = (card: PayorCard) => {   // assumption, demo so far has only changed the Payor Cards, but none of the other types
    if (IS_DEMO) {
      return DEMO_THUMBNAIL;
    } else {
      const cardThumbnail = card.cardAssets.thumbnail ? card.cardAssets.thumbnail : genericOonaThumbnail;
      // temporary, currently old data does not contain this --> awaiting Sir Teddy's adjustment of old data
      return cardThumbnail;
    }
  }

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

  const renderThumbnail = (card: MediflexCard | PayorCard | OtherCards | ReferralCards) => {
    if (!card) return null;

    if (card.type === "MemberCard") {
      if ("idCardType" in card && card.idCardType === "mediflex") {
        return (
          <IonImg 
            src={
              card.cardAssets.thumbnail
                ? card.cardAssets.thumbnail
                : genericMediflexThumbnail    // temporary, currently old data does not contain this --> awaiting Sir Teddy's adjustment of old data
            }
          />
        );
      } else if ("idCardType" in card && card.idCardType !== "mediflex") {
        return (
          <IonImg 
            src={payorThumbnail(card as PayorCard)}
          />
        );
      }
    } else if (card.type === "OtherCard") {
      return (
        <IonImg 
          src={(card as OtherCards).frontIdUrl}
          onClick={() => {
            if (!((card as OtherCards).backIdUrl)) {
              setFlippedCards((prev) => ({
                ...prev,
              }));
            }
          }}
        />
      );
    } else if (card.type === "ReferralCard" && "payor" in card) {
      return (
        <IonImg 
          src={
            card.payor.cardAssets.thumbnail 
              ? card.payor.cardAssets.thumbnail 
              : genericThumbnail              // temporary, currently old data does not contain this --> awaiting Sir Teddy's adjustment of old data
          }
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
        {formattedCards.map((card, index) => (
          <Fragment key={index}>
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
              {renderThumbnail(card)}
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
};

export default MNViewCardDetails;
