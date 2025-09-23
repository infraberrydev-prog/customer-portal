import "./DependentCardDetails.scss";
import { useState, Fragment } from "react";
import { IonLabel, IonImg, IonIcon } from "@ionic/react";
import {
  eyeOffOutline,
  eyeOutline,
  chevronForward,
  chevronBack,
  closeOutline,
  personCircleOutline,
} from "ionicons/icons";
import { MedilinkSmallLogo, MediflexWatermark, SiteLogo } from "assets/index";
import genericThumbnail from "assets/genericPNG/generic-thumbnail.png";
import genericOonaThumbnail from "assets/genericPNG/generic-oona-thumbnail.png";
import CardFrontView from "./CardFrontView/CardFrontView";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";
import { useAuthStore } from "stores/global/auth";
import { useMemberDependentsStore } from "../useDependentsStore";
import { isEmpty } from "lodash";
import { iMNStackedCardDetails } from "../../../../../components/MNStackedCard/MNStackedCard";
import { maskNumber, formatCardNumber } from "utils/lib/common";
import { MemberDataForm } from "pages/InApp/Home/EmployeeView/MemberCard/provider";
import { DEMO_THUMBNAIL, IS_DEMO } from "types/Global/constants";

export interface iDependentCardThumbnail extends iMNStackedCardDetails {
  data?: MemberDataForm;
}

const DependentCardDetails = ({
  cards,
  selectedIndex,
}: {
  cards: iDependentCardThumbnail[];
  selectedIndex: number;
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showFrontView, setShowFrontView] = useState(true);
  const [selectedThumbnail, setSelectedThumbnail] = useState(
    selectedIndex ?? 1
  );
  const selectedCardData = cards[selectedThumbnail - 1].data;
  const { dependentMemberCardDetails } = useMemberDependentsStore();
  const { authUser } = useAuthStore();
  const breakpoint = useBreakpoint();
  const { hideDialog } = useMNDialogStore();

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  // Function to mask all but the last 4 digits
  // const maskNumber = (text: string) => {
  //   return text.replace(
  //     /(\d{4})[- ]?(\d{4})[- ]?(\d{4})[- ]?/,
  //     "**** **** **** "
  //   );
  // };

  return (
    <div className={`mn-card-parent-container ${breakpoint}`}>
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
          if (cards.length > 1) {
            setSelectedThumbnail((prev) => (prev > 1 ? prev - 1 : prev));
          }

          if (!showFrontView) setShowFrontView(!showFrontView);
        }}
      />
      <div className={`mn-card-details-container ${breakpoint}`}>
        <div className={`mn-vmc-details-main-bg `}>
          <div className="mn-vmc-details-cntr">
            <div className={`mn-vmc-bg-pattern`} />
            <div className="mn-vmc-details-header">
              {/* {authUser?.account.logoUrl && (
                <IonImg
                  className="mn-vmc-img-company"
                  src={authUser?.account.logoUrl}
                />
              )} */}
              <div className="mn-vmc-card-info-content">
                <div className="photo-cntr">
                  {selectedCardData?.faceUrl ? (
                    <IonImg
                      className="mn-vmc-img-photo"
                      src={selectedCardData?.faceUrl}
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
                    {selectedCardData?.nameOnCard}
                  </IonLabel>
                  <IonLabel className="mn-vmc-member-id">
                    <span>
                      {isVisible
                        ? formatCardNumber(selectedCardData?.cardNumber || "")
                        : maskNumber(selectedCardData?.cardNumber || "")}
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

            {dependentMemberCardDetails && (
              <CardFrontView
                data={dependentMemberCardDetails[selectedThumbnail - 1]}
              />
            )}

            <div className="mn-vmc-details-footer">
              <MedilinkSmallLogo className="verified-icon" />
              <IonLabel className="mn-vmc-member-id-label">
                <span className="mn-vmc-label">Date Issued</span>
                {`${
                  selectedCardData?.dateVerified &&
                  !isEmpty(selectedCardData?.dateVerified)
                    ? selectedCardData?.dateVerified
                    : "-"
                }`}
              </IonLabel>
            </div>
          </div>
        </div>
      </div>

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

          if (!showFrontView) setShowFrontView(!showFrontView);
        }}
      />
      <div className={`dependent-details-card-thumbnail`}>
        {cards.map((card, index) => (
          <Fragment key={index}>
            {card.type === "MemberCard" || card.type === "DependentCard" ? (
              <div
                className={`mn-medicard-thumbnail-card ${
                  selectedThumbnail - 1 === index ? "active-thumbnail" : ""
                }`}
                onClick={() => {
                  setSelectedThumbnail(index + 1);
                }}
              >
                {card.idCardType?.toLowerCase() === "oona" ? (
                  <IonImg
                    src={
                      IS_DEMO
                        ? DEMO_THUMBNAIL
                        : genericOonaThumbnail
                    }
                  />
                ) : (
                  <>
                    <IonImg src={
                      IS_DEMO
                        ? DEMO_THUMBNAIL
                        :genericThumbnail
                      } 
                    />
                    {authUser?.account.logoUrl ? (
                      <IonImg
                        className="mn-thumbnail-sitelogo-placeholder"
                        src={authUser?.account.logoUrl}
                      />
                    ) : (
                      <SiteLogo className="mn-thumbnail-sitelogo-placeholder" />
                    )}
                    {authUser?.account.watermarkLogoUrl ? (
                      <IonImg
                        className="mn-thumbnail-sitelogo-watermark"
                        src={authUser?.account.watermarkLogoUrl}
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
                }`}
                src={card.frontSrc}
                onClick={() => {
                  setSelectedThumbnail(index + 1);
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

export default DependentCardDetails;
