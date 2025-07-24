import { useState, Fragment } from "react";
import { IonLabel, IonImg, IonIcon } from "@ionic/react";
import {
  eyeOffOutline,
  eyeOutline,
  chevronForward,
  chevronBack,
  closeOutline,
  repeatOutline,
  personCircleOutline,
} from "ionicons/icons";
import "./MNViewMemberCardDetails.scss";
import { MNButton } from "components/MNButton/MNButton";
import { MedilinkSmallLogo, MediflexWatermark } from "assets/index";
import CardFrontView from "./CardFrontView/CardFrontView";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";
import { MemberDataForm } from "pages/InApp/Home/EmployeeView/MemberCard/provider";
import dayjs from "dayjs";
import { DEFAULT_DATE_FORMAT } from "utils/lib/validations";
import { iMNStackedCardDetails } from "../MNStackedCard";
import { isEmpty } from "lodash";
import genericThumbnail from "assets/genericPNG/generic-thumbnail.png";
import genericOonaThumbnail from "assets/genericPNG/generic-oona-thumbnail.png";
import { SiteLogo } from "assets/index";
import { useMemberAccountDetailsStore } from "pages/InApp/Home/EmployeeView/store";
import { useAuthStore } from "../../../stores/global/auth";
import { maskNumber, formatToTitleCase } from "../../../utils/lib/common";
import { formatCardNumber } from "../../../utils/lib/common";
import { MEMBER_ACCOUNT_TYPE_CONFIG } from "../../../types/Global/constants";
import CardBackView from "./CardBackView/CardBackView";

const MNViewMemberCardDetails = ({
  cards,
  memberDataArray,
  initialIndex,
}: {
  cards: iMNStackedCardDetails[];
  memberDataArray: MemberDataForm[];
  initialIndex?: number;
}) => {
  const [isVisible, setIsVisible] = useState(false);
  //const [showFrontView, setShowFrontView] = useState(true);
  //const [flipMemberCardFrontView, setFlipMemberCardFrontView] = useState(true);
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const [selectedThumbnail, setSelectedThumbnail] = useState(initialIndex ?? 1);
  const data = memberDataArray[selectedThumbnail - 1];
  const { authUser } = useAuthStore();
  const breakpoint = useBreakpoint();
  const { hideDialog } = useMNDialogStore();
  const { memberAccountDetails } = useMemberAccountDetailsStore();
  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };
  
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
          // if (!showFrontView) setShowFrontView(!showFrontView);
        }}
      />
      {/* {cards[selectedThumbnail - 1] &&
      cards[selectedThumbnail - 1].type === "MemberCard" ? ( */}
      {currentCard?.type === "MemberCard" ? (
        // flipMemberCardFrontView ? (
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
                      {memberAccountDetails?.faceUrl ? (
                        <IonImg
                          className="mn-vmc-img-photo"
                          src={memberAccountDetails?.faceUrl}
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
                  <div className="mn-vmc-card-info">
                    <div className="mn-vmc-personal-card-info">
                      <IonLabel className="mn-vmc-member-name">
                        {/* {formatToTitleCase(data.firstName)}{" "}
                        {data.middleName
                          ? `${formatToTitleCase(data.middleName?.charAt(0))}. `
                          : ""}
                        {formatToTitleCase(data.lastName)}
                        {data.suffix
                          ? ` ${formatToTitleCase(data.suffix)}`
                          : ""} */}
                        {formatToTitleCase(data.nameOnCard)}
                      </IonLabel>

                      <IonLabel className="mn-vmc-member-id">
                        <span>
                          {isVisible
                            ? formatCardNumber(data.cardNumber || "")
                            : maskNumber(data.cardNumber || "")}
                        </span>

                        <IonIcon
                          className="mn-vmc-member-eye-icon"
                          onClick={toggleVisibility}
                          icon={isVisible ? eyeOutline : eyeOffOutline}
                        />
                      </IonLabel>
                      <IonLabel className="mn-vmc-member-id-label">
                        Card Number
                      </IonLabel>
                    </div>
                  </div>
                </div>
                {/* {flipMemberCardFrontView && <CardFrontView data={data} />} */}
                <CardFrontView data={data} />
                <div className="mn-vmc-details-footer">
                  <MedilinkSmallLogo className="verified-icon" />
                  <IonLabel className="mn-vmc-member-id-label">
                    <span className="mn-vmc-label">Date Issued</span>
                    {dayjs(data.dateIssued).isValid()
                      ? dayjs(data.dateIssued).format(DEFAULT_DATE_FORMAT)
                      : "-"}
                  </IonLabel>
                </div>
              </div>
              {data?.employmentType === MEMBER_ACCOUNT_TYPE_CONFIG.C.id &&
                authUser?.employmentInformation && (
                  <MNButton
                    className="member-card-flip-btn ion-no-margin"
                    onClick={() =>
                      // setFlipMemberCardFrontView(!flipMemberCardFrontView)
                      toggleFlip(selectedThumbnail - 1)
                    }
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
                      data.employmentType === MEMBER_ACCOUNT_TYPE_CONFIG.C.id &&
                      authUser?.employmentInformation && (
                        <IonImg
                          className="mn-vmc-img-company"
                          src={data.cardLogo}
                        />
                      )}
                  </div>
                  <CardBackView />
                  <div className="mn-vmc-details-footer">
                    <MedilinkSmallLogo className="verified-icon" />
                    <IonLabel className="mn-vmc-member-id-label">
                      <span className="mn-vmc-label">Date Issued</span>
                      {dayjs(data.dateIssued).isValid()
                        ? dayjs(data.dateIssued).format(DEFAULT_DATE_FORMAT)
                        : "-"}
                    </IonLabel>
                  </div>
                </div>
                <MNButton
                  className="member-card-flip-btn ion-no-margin"
                  onClick={() =>
                    // setFlipMemberCardFrontView(!flipMemberCardFrontView)
                    toggleFlip(selectedThumbnail - 1)
                  }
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
                // cards[selectedThumbnail - 1][
                //   showFrontView ? "frontSrc" : "backSrc"
                // ]
                isFlipped || !currentCard.backSrc
                  ? currentCard.frontSrc
                  : currentCard.backSrc
              }
              title={"image"}
              onClick={() => {}}
            />
            {cards[selectedThumbnail - 1].backSrc && (
              <MNButton
                onClick={() =>
                  // setShowFrontView(!showFrontView)
                  toggleFlip(selectedThumbnail - 1)
                }
                className="id-img-flip-btn"
              >
                <IonIcon src={repeatOutline} />
                &nbsp; Flip ID
              </MNButton>
            )}
          </div>
        </div>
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
          // if (!showFrontView) setShowFrontView(!showFrontView);
        }}
      />
      <div
        className={`mn-card-thumbnail ${
          selectedThumbnail > 1 ? "other-card-thumbnail" : ""
        }`}
      >
        {cards.map((card, index) => (
          <Fragment key={index}>
            {card.type === "MemberCard" || card.type === "DependentCard" ? (
              <div
                className={`mn-medicard-thumbnail-card ${
                  selectedThumbnail - 1 === index ? "active-thumbnail" : ""
                } ${cards.length >= 5 && "smallest"}`}
                onClick={() => {
                  setSelectedThumbnail(index + 1);
                  if (!card.backSrc) {
                    // setShowFrontView(true);
                    setFlippedCards((prev) => ({
                      ...prev,
                      [index]: prev[index] !== undefined ? prev[index] : true,
                    }));
                  }
                }}
              >
                {card.idCardType?.toLowerCase() === "oona" ? (
                  <>
                    <IonImg src={genericOonaThumbnail} />
                  </>
                ):(                  
                  <>
                    <IonImg src={genericThumbnail} />
                    {authUser && authUser.account?.logoUrl ? (
                      <IonImg
                        className="mn-thumbnail-sitelogo-placeholder"
                        src={authUser.account?.logoUrl}
                      />            
                    ) : (
                      <SiteLogo className="mn-thumbnail-sitelogo-placeholder" />
                    )}
                    {authUser && authUser.account?.watermarkLogoUrl ? (     
                      <IonImg
                        className="mn-thumbnail-sitelogo-watermark"
                        src={authUser.account.watermarkLogoUrl}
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
                    // setShowFrontView(true);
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
