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
import { MedilinkSmallLogo, MediflexWatermark } from "assets/index";
import CardFrontView from "./CardFrontView/CardFrontView";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";
// import dayjs from "dayjs";
// import { DEFAULT_DATE_FORMAT } from "utils/lib/validations";
import { isEmpty } from "lodash";
import genericThumbnail from "assets/genericPNG/generic-thumbnail.png";
import genericOonaThumbnail from "assets/genericPNG/generic-oona-thumbnail.png";
import { SiteLogo } from "assets/index";
// import { useMemberAccountDetailsStore } from "pages/InApp/Home/EmployeeView/store";
import { iMNStackedCardDetails } from "../../../../../components/MNStackedCard/MNStackedCard";
import { useAuthStore } from "../../../../../stores/global/auth";
// import { useQuery } from "@tanstack/react-query";
// import { getMemberAccountDetails } from "../../../../../services/memberManagement";
import { maskNumber, formatCardNumber } from "utils/lib/common";
import {
  iDependentId,
  iMediflexIdInfoDependent,
  iPayorIdInfoDependent,
} from "types/User/users";
import { useMemberDependentsStore } from "../useDependentsStore";
import { iMemberAccountDetailsResponse } from "services/memberManagement";

export interface iDependentCardThumbnail extends iMNStackedCardDetails {
  data?: iDependentId;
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
  const dependents = useMemberDependentsStore((s) => s.dependents);
  const { authUser } = useAuthStore();
  const breakpoint = useBreakpoint();
  const { hideDialog } = useMNDialogStore();
  // const { data } = useMemberAccountDetailsStore();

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

  // const { data } = useQuery({
  //   queryKey: ["GET_DEPENDENT_DETAILS", selectedThumbnail],
  //   queryFn: async () => {
  //     const externalId = cards[Number(selectedThumbnail) - 1]?.externalId;
  //     const fetchData = await getMemberAccountDetails({ externalId });
  //     if (fetchData) {
  //       return { fetchData, externalId };
  //     } else {
  //       return null;
  //     }
  //   },
  //   retry: 1,
  // });

  // if (!data) return;
  const mapDependent = (
    dependent: iMediflexIdInfoDependent | iPayorIdInfoDependent
  ): iMemberAccountDetailsResponse => {
    if ("personalInfo" in dependent) {
      // mediflex
      return {
        name: dependent.personalInfo.nameOnCard,
        cardNumber: dependent.cardNumber,
        accountNumber: "",
        accountName: dependent.personalInfo.nameOnCard,
        coverageStartDate: "",
        coverageEndDate: "",
        statusMovementDate: "",
        plan: { code: "", description: "", addOn: "" },
        maxCoverageLimit: "",
        accountType: "",
        relationship: "",
        dateIssued: dependent.dateIssued,
        faceUrl: "",
        gender: dependent.personalInfo.gender,
        dateOfBirth: dependent.personalInfo.dateOfBirth,
        dependentNames: [],
        legalAge: true,
        signature: "",
        policyNumber: "",
        type: dependent.type,
        status: undefined, // plan status
      };
    } else {
      // payor
      return {
        name: dependent.memberInfo.nameOnCard,
        cardNumber: dependent.cardNumber,
        accountNumber: "",
        accountName: dependent.memberInfo.nameOnCard,
        coverageStartDate: dependent.benefitsInformation.coverageStartDate,
        coverageEndDate: dependent.benefitsInformation.coverageEndDate,
        statusMovementDate: dependent.benefitsInformation.statusMovementDate,
        plan: {
          code: dependent.benefitsInformation.plan.code,
          description: dependent.benefitsInformation.plan.description,
          addOn: dependent.benefitsInformation.plan.addOn,
        },
        maxCoverageLimit: dependent.benefitsInformation.maximumCoverageLimit,
        accountType: dependent.benefitsInformation.accountType,
        relationship: dependent.benefitsInformation.relationship || "",
        dateIssued: dependent.dateIssued,
        faceUrl: "",
        gender: dependent.memberInfo.gender,
        dateOfBirth: dependent.memberInfo.dateOfBirth,
        dependentNames: [],
        legalAge: true,
        signature: "",
        policyNumber: dependent.benefitsInformation.policyNo,
        principalName: dependent.benefitsInformation.principalName || "",
        type: dependent.type,
        status: dependent.benefitsInformation.status,
      };
    }
  };

  const fullDependent =
    dependents?.mediflexId.find(
      (d) => d.cardNumber === selectedCardData?.idNo
    ) ||
    dependents?.payorId.find((d) => d.cardNumber === selectedCardData?.idNo);

  const mappedData = fullDependent ? mapDependent(fullDependent) : undefined;
console.log("cards: ", cards);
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
                        ? formatCardNumber(selectedCardData?.idNo || "")
                        : maskNumber(selectedCardData?.idNo || "")}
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

            {mappedData && (
              <CardFrontView
                data={mappedData}
                externalId={selectedCardData?.externalId || ""}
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
                {/* <MNStackedCard cards={[card]} isThumbnail/> */}
                {/* <CardLogo className="mn-site-logo" /> */}
                {card.idCardType?.toLowerCase() === "mediflex" ? (
                  <IonImg src={genericThumbnail} />
                ):(
                  <IonImg src={genericOonaThumbnail} />
                )}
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
