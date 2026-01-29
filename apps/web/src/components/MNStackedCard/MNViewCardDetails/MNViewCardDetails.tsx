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
import {
  MediflexCard,
  OtherCards,
  PayorCard,
  ReferralCards,
  StackCards,
} from "pages/InApp/Home/EmployeeView/provider";
import { MNButton } from "components/MNButton/MNButton";
import { DEMO_THUMBNAIL, IS_DEMO_NO_CODE } from "types/Global/constants";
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
  const [imageOrientation, setImageOrientation] = useState<
    "portrait" | "landscape" | null
  >(null);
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
    ...(!isEmpty(cards.memberCards.mediflexCard)
      ? cards.memberCards.mediflexCard
      : []),
    ...(!isEmpty(cards.memberCards.payorCard)
      ? cards.memberCards.payorCard
      : []),
    ...(!isEmpty(cards.dependentCards.mediflexCard)
      ? cards.dependentCards.mediflexCard
      : []),
    ...(!isEmpty(cards.dependentCards.payorCard)
      ? cards.dependentCards.payorCard
      : []),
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
      if (
        "idCardType" in currentCard &&
        currentCard.idCardType === "mediflex"
      ) {
        return (
          <div className="mn-main-card-details-container">
            <div className="mn-main-card-details-main-bg">
              <MediflexCardView
                card={currentCard as MediflexCard}
                isFlipped={isFlipped}
              />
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
        );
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
      );
    } else if (currentCard.type === "ReferralCard") {
      const displayCard = currentCard as ReferralCards;
      return (
        <div className="mn-main-card-details-container referral-card">
          <div className="mn-main-card-details-main-bg referral-card-wrapper"></div>
          <ReferralCard data={displayCard} type={"view"} />
        </div>
      );
    }
  };

  const renderThumbnail = (cardThumbnail: string, genericCard: string) => {
    return cardThumbnail || genericCard;
  };

  const displayThumbnail = (
    card: MediflexCard | PayorCard | OtherCards | ReferralCards
  ) => {
    if (!card) return null;

    switch (card.type) {
      case "MemberCard": {
        /* NOTE: In the addition of a new payor with its own generic thumbnail, create a new 
        else-if statement such that the fall back thumbnail is always the Mediflex thumbnail */
        if (!("idCardType" in card)) return null;
        // Oona member ID card
        if (card.idCardType.toLowerCase() === "oona") {
          return IS_DEMO_NO_CODE ? (
            <IonImg src={DEMO_THUMBNAIL} />
          ) : (
            <IonImg
              src={renderThumbnail(
                card.cardAssets.thumbnail,
                genericOonaThumbnail
              )}
            />
          );
        } else {
          // Mediflex or Payor member ID card
          return (
            <IonImg
              src={renderThumbnail(
                card.cardAssets.thumbnail,
                genericMediflexThumbnail
              )}
            />
          );
        }
      }
      case "OtherCard": {
        if (!("frontIdUrl" in card)) return null;
        // Other linked ID card
        return (
          <IonImg
            src={card.frontIdUrl}
            onClick={() => {
              if (!card.backIdUrl) {
                setFlippedCards((prev) => ({
                  ...prev,
                }));
              }
            }}
          />
        );
      }
      case "ReferralCard": {
        if (!("payor" in card)) return null;
        // Referral ID cards
        return (
          <IonImg
            src={renderThumbnail(
              card.payor.cardAssets.thumbnail,
              genericThumbnail
            )}
          />
        );
      }
    }
  };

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
          if (
            formattedCards.length > 1 &&
            selectedThumbnail < formattedCards.length
          ) {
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
              {displayThumbnail(card)}
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
};

export default MNViewCardDetails;
