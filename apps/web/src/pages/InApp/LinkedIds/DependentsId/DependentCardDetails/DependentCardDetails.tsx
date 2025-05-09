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
import "./DependentCardDetails.scss";
import { MediflexSmallLogo, MediflexWatermark } from "assets/index";
import CardFrontView from "./CardFrontView/CardFrontView";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";
import dayjs from "dayjs";
import { DEFAULT_DATE_FORMAT } from "utils/lib/validations";
import { isEmpty } from "lodash";
import genericThumbnail from "assets/genericPNG/generic-thumbnail.png";
import { SiteLogo } from "assets/index";
// import { useMemberAccountDetailsStore } from "pages/InApp/Home/EmployeeView/store";
import { iMNStackedCardDetails } from "../../../../../components/MNStackedCard/MNStackedCard";
import { useAuthStore } from "../../../../../stores/global/auth";
import { useQuery } from "@tanstack/react-query";
import { getMemberAccountDetails } from "../../../../../services/memberManagement";

export interface iDepdentCardDetails {
  account_name: string;
  account_number: string;
  account_type: string;
  card_number: string;
  coverage_end_date: string;
  coverage_start_date: string;
  dateIssued: string;
  dateOfBirth: string;
  dependent_names: string[];
  faceUrl: string;
  gender: string;
  legalAge: boolean;
  max_coverage_limit: string | number;
  name: string;
  plan_type: string;
  relationship: string;
  signature: string;
}
export interface iDependentCardThumbnail extends iMNStackedCardDetails {
  externalId: string;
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
  const { authUser } = useAuthStore();
  const breakpoint = useBreakpoint();
  const { hideDialog } = useMNDialogStore();
  // const { data } = useMemberAccountDetailsStore();

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  // Function to mask all but the last 4 digits
  const maskNumber = (text: string) => {
    return text.replace(
      /(\d{4})[- ]?(\d{4})[- ]?(\d{4})[- ]?/,
      "**** **** **** "
    );
  };

  const { data } = useQuery({
    queryKey: ["GET_DEPENDENT_DETAILS", selectedThumbnail],
    queryFn: async () => {
      const externalId = cards[Number(selectedThumbnail) - 1]?.externalId;
      const fetchData = await getMemberAccountDetails({ externalId });
      if (fetchData) {
        return fetchData;
      } else {
        return null;
      }
    },
    retry: 1,
  });

  if (!data) return;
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
            setSelectedThumbnail(
              selectedThumbnail >= cards.length ? selectedThumbnail - 1 : 1
            );
          }

          if (!showFrontView) setShowFrontView(!showFrontView);
        }}
      />
      <div className={`mn-card-details-container ${breakpoint}`}>
        <div className={`mn-vmc-details-main-bg `}>
          <div className="mn-vmc-details-cntr">
            <div className={`mn-vmc-bg-pattern`} />
            <div className="mn-vmc-details-header">
              {authUser?.employmentInformation.account.logoUrl && (
                <IonImg
                  className="mn-vmc-img-company"
                  src={authUser?.employmentInformation.account.logoUrl}
                />
              )}
              <div className="mn-vmc-card-info-content">
                <div className="photo-cntr">
                  {data?.data?.faceUrl ? (
                    <IonImg
                      className="mn-vmc-img-photo"
                      src={data?.data?.faceUrl}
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
                <div className="mn-vmc-card-info">
                  <div className="mn-vmc-personal-card-info">
                    <IonLabel className="mn-vmc-member-name">
                      {data?.data.name}
                    </IonLabel>
                    <IonLabel className="mn-vmc-member-id">
                      <span>
                        {isVisible
                          ? data?.data?.card_number
                          : maskNumber(data?.data?.card_number || "")}
                      </span>

                      <IonIcon
                        className="mn-vmc-member-eye-icon"
                        onClick={toggleVisibility}
                        icon={isVisible ? eyeOutline : eyeOffOutline}
                      />
                    </IonLabel>
                    <IonLabel className="mn-vmc-member-id-label">
                      Mediflex ID
                    </IonLabel>
                  </div>
                </div>
              </div>
            </div>

            <CardFrontView data={data?.data} />

            <div className="mn-vmc-details-footer">
              <MediflexSmallLogo className="verified-icon" />
              <IonLabel className="mn-vmc-member-id-label">
                <span className="mn-vmc-label">Date Issued</span>
                {`${
                  data?.data?.dateIssued && !isEmpty(data?.data.dateIssued)
                    ? dayjs(data?.data.dateIssued).format(DEFAULT_DATE_FORMAT)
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
                {/* <MNStackedCard cards={[card]} isThumbnail/> */}
                {/* <CardLogo className="mn-site-logo" /> */}
                <IonImg src={genericThumbnail} />
                {authUser?.employmentInformation.account.logoUrl ? (
                  <IonImg
                    className="mn-thumbnail-sitelogo-placeholder"
                    src={authUser?.employmentInformation.account.logoUrl}
                  />
                ) : (
                  <SiteLogo className="mn-thumbnail-sitelogo-placeholder" />
                )}
                {authUser?.employmentInformation.account.watermarkLogoUrl ? (
                  <IonImg
                    className="mn-thumbnail-sitelogo-watermark"
                    src={
                      authUser?.employmentInformation.account.watermarkLogoUrl
                    }
                  />
                ) : (
                  <SiteLogo className="mn-thumbnail-sitelogo-watermark" />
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
