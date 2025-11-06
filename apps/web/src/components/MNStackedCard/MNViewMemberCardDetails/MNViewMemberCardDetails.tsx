import "./MNViewMemberCardDetails.scss";
import { useState, Fragment } from "react";
import { IonLabel, IonImg, IonIcon } from "@ionic/react";
import {
  chevronForward,
  chevronBack,
  closeOutline,
  repeatOutline,
  personCircleOutline,
} from "ionicons/icons";
import { MNButton } from "components/MNButton/MNButton";
import { MedilinkSmallLogo, MediflexWatermark, SiteLogo } from "assets/index";
import { useAuthStore } from "../../../stores/global/auth";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";
import { MemberDataForm } from "pages/InApp/Home/EmployeeView/MemberCard/provider";
import { DEFAULT_DATE_FORMAT } from "utils/lib/validations";
import {
  IS_DEMO,
  MEMBER_ACCOUNT_TYPE_CONFIG,
} from "../../../types/Global/constants";
import { iMNStackedCardDetails } from "../MNStackedCard";
import { isEmpty } from "lodash";
import dayjs from "dayjs";
import genericThumbnail from "assets/genericPNG/generic-thumbnail.png";
import genericOonaThumbnail from "assets/genericPNG/generic-oona-thumbnail.png";
import genericMetrodentalThumbnail from "assets/genericPNG/generic-metrodental-thumbnail.png";
import CardFrontView from "./CardFrontView/CardFrontView";
import CardBackView from "./CardBackView/CardBackView";
import { DEMO_THUMBNAIL } from "../../../types/Global/constants";
import ReferralCard from "pages/InApp/Home/EmployeeView/ReferralCard/ReferralCard";
import { useReferralsStore } from "pages/InApp/Shop/store";

const MNViewMemberCardDetails = ({
  cards,
  memberDataArray,
  initialIndex,
}: {
  cards: iMNStackedCardDetails[];
  memberDataArray: MemberDataForm[];   // TO DO: remove and refactor IdWidgetMultiplePolicy
  initialIndex?: number;
}) => {
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const [selectedThumbnail, setSelectedThumbnail] = useState(initialIndex ?? 1);
  const { isUnlocked } = useReferralsStore();
  const data = isUnlocked 
    ? memberDataArray[selectedThumbnail - 2] 
    : memberDataArray[selectedThumbnail - 1];
  const { authUser, authMultiplePolicy } = useAuthStore();
  const breakpoint = useBreakpoint();
  const { hideDialog } = useMNDialogStore();

  const toggleFlip = (index: number) => {
    setFlippedCards((prev) => ({
      ...prev,
      [index]: !(prev[index] ?? true),
    }));
  };

  const isFlipped = flippedCards[selectedThumbnail - 1] ?? true;
  const currentCard = cards[selectedThumbnail - 1];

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
          !(cards.length > 1) ? "disabled" : ""
        }`}
        onClick={() => {
          if (cards.length > 1 && selectedThumbnail > 1) {
            setSelectedThumbnail(
              selectedThumbnail > 1 ? selectedThumbnail - 1 : 1
            );
          }
        }}
      />
      {currentCard?.type === "ReferralCard" && authMultiplePolicy ? (
        <ReferralCard
          data={{
            name: authMultiplePolicy[0].mediflexId.personalInfo.nameOnCard,
            brandName: currentCard?.brandName || "",
            display: "card",
          }}
        />
      ):(
        currentCard.type === "MemberCard" ? (
          isFlipped ? (
            <div className={`mn-main-card-details-container ${breakpoint}`}>
              <div className={`mn-vmc-details-main-bg `}>
                <div className="mn-main-vmc-details-cntr">
                  <div className={`mn-vmc-bg-pattern`} />
                  <div className="mn-vmc-details-header">
                    {data &&
                      data?.cardLogo &&
                      data.employmentType === MEMBER_ACCOUNT_TYPE_CONFIG.C.id &&
                      authUser?.employmentInformation && (
                        <IonImg
                          className="mn-vmc-img-company"
                          src={data.cardLogo}
                        />
                      )}
                    <div className="mn-vmc-card-info-content">
                      <div className="photo-cntr">
                        {!isEmpty(data.faceUrl) ? (
                          <IonImg
                            className="mn-vmc-img-photo"
                            src={data.faceUrl}
                          />
                        ) : (
                          <IonIcon
                            icon={personCircleOutline}
                            className="mn-vmc-img-photo"
                            style={{ color: "#DCDEE2" }}
                          />
                        )}
                        <MediflexWatermark className="mn-vmc-watermark" />
                      </div>
                    </div>
                  </div>
                  <CardFrontView data={data} />
                  <div className="mn-vmc-details-footer">
                    <MedilinkSmallLogo className="verified-icon" />
                    <IonLabel className="mn-vmc-member-id-label">
                      <span className="mn-vmc-label">Date Issued</span>
                      {dayjs(data.dateCreated).isValid()
                        ? dayjs(data.dateCreated).format(DEFAULT_DATE_FORMAT)
                        : "-"}
                    </IonLabel>
                  </div>
                </div>
                {data.idCardType === "mediflex" && (
                  <MNButton
                    className="member-card-flip-btn ion-no-margin"
                    onClick={() => toggleFlip(selectedThumbnail - 1)}
                  >
                    <IonIcon src={repeatOutline} />
                    &nbsp; Flip ID
                  </MNButton>
                )}
              </div>
            </div>
          ) : (
            // BACK VIEW
            <>
              <div className={`mn-main-card-details-container ${breakpoint}`}>
                <div className={`mn-vmc-details-main-bg `}>
                  <div className="mn-main-vmc-details-cntr">
                    <div className={`mn-vmc-bg-pattern`} />
                    <div className="mn-vmc-details-header">
                      {data &&
                        data?.cardLogo &&
                        data.employmentType ===
                          MEMBER_ACCOUNT_TYPE_CONFIG.C.id && (
                          <IonImg
                            className="mn-vmc-img-company"
                            src={data.cardLogo}
                          />
                        )}
                    </div>
                    <CardBackView data={data} />
                    <div className="mn-vmc-details-footer">
                      <MedilinkSmallLogo className="verified-icon" />
                      <IonLabel className="mn-vmc-member-id-label">
                        <span className="mn-vmc-label">Date Issued</span>
                        {dayjs(data.dateCreated).isValid()
                          ? dayjs(data.dateCreated).format(DEFAULT_DATE_FORMAT)
                          : "-"}
                      </IonLabel>
                    </div>
                  </div>
                  <MNButton
                    className="member-card-flip-btn ion-no-margin"
                    onClick={() => toggleFlip(selectedThumbnail - 1)}
                  >
                    <IonIcon src={repeatOutline} />
                    &nbsp; Flip ID
                  </MNButton>
                </div>
              </div>
            </>
          )
        ) : (
          <div className={`mn-card-image-container ${breakpoint}`}>
            <div className="img-id-flip-container">
              <IonImg
                className="mn-card-image-content"
                src={
                  isFlipped || !currentCard.backSrc
                    ? currentCard.frontSrc
                    : currentCard.backSrc
                }
                title={"image"}
                onClick={() => {}}
              />
              {cards[selectedThumbnail - 1].backSrc && (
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
      )}
      <IonIcon
        src={chevronForward}
        className={`mn-next-card ${selectedThumbnail > 1 ? "other-card" : ""} ${
          !(cards.length > 1) ? "disabled" : ""
        }`}
        onClick={() => {
          if (cards.length > 1) {
            setSelectedThumbnail(
              selectedThumbnail < cards.length
                ? selectedThumbnail + 1
                : cards.length
            );
          }
        }}
      />
      <div
        className={`mn-card-thumbnail ${
          selectedThumbnail > 1 ? "other-card-thumbnail" : ""
        }`}
      >
        {cards.map((card, index) => (
          <Fragment key={index}>
            {card.type === "MemberCard" || card.type === "DependentCard" || card.type === "ReferralCard" ? (
              <div
                className={`mn-medicard-thumbnail-card ${
                  selectedThumbnail - 1 === index ? "active-thumbnail" : ""
                } ${cards.length >= 5 && "smallest"}`}
                onClick={() => {
                  setSelectedThumbnail(index + 1);
                  if (!card.backSrc) {
                    setFlippedCards((prev) => ({
                      ...prev,
                      [index]: prev[index] !== undefined ? prev[index] : true,
                    }));
                  }
                }}
              >
                {card.idCardType?.toLowerCase() === "oona" ? (
                  <>
                    <IonImg
                      src={
                        IS_DEMO
                          ? DEMO_THUMBNAIL
                          : genericOonaThumbnail
                      }
                    />
                  </>
                ) : card.idCardType?.toLowerCase() === "metrodental" ? 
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
                    {data?.cardLogo ? (
                      <IonImg
                        className="mn-thumbnail-sitelogo-placeholder"
                        src={data.cardLogo}
                      />
                    ) : (
                      <SiteLogo className="mn-thumbnail-sitelogo-placeholder" />
                    )}
                    {data?.cardWatermark ? (
                      <IonImg
                        className="mn-thumbnail-sitelogo-watermark"
                        src={data.cardWatermark}
                      />
                    ) : (
                      <SiteLogo className="mn-thumbnail-sitelogo-watermark" />
                    )}
                  </>
                )}
              </div>
            ) : card.frontSrc && !isEmpty(card.frontSrc) ? (
              <IonImg
                className={`mn-mdeflex-other-card ${
                  selectedThumbnail - 1 === index ? "active-thumbnail" : ""
                } ${cards.length >= 5 && "smallest"}`}
                src={card.frontSrc}
                onClick={() => {
                  setSelectedThumbnail(index + 1);
                  if (!card.backSrc) {
                    setFlippedCards((prev) => ({
                      ...prev,
                      [index]: prev[index] !== undefined ? prev[index] : true,
                    }));
                  }
                }}
              />
            ) : (
              <></>
            )}
          </Fragment>
        ))}
      </div>
    </div>
  );
};

export default MNViewMemberCardDetails;
