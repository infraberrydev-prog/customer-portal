import { IonLabel, IonImg } from "@ionic/react";
import isEmpty from "lodash/isEmpty";
import "./MNStackedCard.scss";
import mediflexCard from "assets/banners/mediflexCard.png";
import oonaCard from "assets/banners/oonaCard.png";
import { useMNDialogStore } from "components/MNDialog/store";
import MNViewMemberCardDetails from "./MNViewMemberCardDetails/MNViewMemberCardDetails";
import { useBreakpoint } from "utils/global";
import { useAuthStore } from "stores/global/auth";
import {
  MemberDataForm,
  useMemberData,
  // useMemberData,
} from "pages/InApp/Home/EmployeeView/MemberCard/provider";
import { MNIWatermark, SiteLogo } from "../../assets";
import { includes } from "lodash";
import { Fragment } from "react";
import {
  formatCardNumberSpace,
  maskNumber,
  //  formatCardNumber,
  formatToTitleCase,
} from "../../utils/lib/common";
// import { useMemberAccountDetailsStore } from "../../pages/InApp/Home/EmployeeView/store";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import { iPayorMultipleId } from "types/User/users";

export type CardTypes = "MemberCard" | "DependentCard" | "OtherCard";
export interface iMNStackedCardDetails {
  type: CardTypes;
  frontSrc?: string;
  backSrc?: string;
  idNumber?: string;
}
interface iMNStackedCard {
  cards: iMNStackedCardDetails[];
  data?: iPayorMultipleId[];
}

const MNStackedCard = ({ cards, data }: iMNStackedCard) => {
  const { showDialog } = useMNDialogStore();
  const { authUser, isPayor } = useAuthStore();
  // const { memberAccountDetails } = useMemberAccountDetailsStore();
  const memberDataEmployee = useMemberData();
  const breakpoint = useBreakpoint();
  const { isOona } = useSubdomainStore();

  const mapPayorMultipleIdToMemberDataForm = (
    item: iPayorMultipleId
  ): MemberDataForm => {
    return {
      faceUrl: "",
      id: item.idNo ?? "",
      firstName: "",
      middleName: "",
      lastName: "",
      suffix: "",
      cardNumber: item.idNo ?? "",
      gender: item.gender ?? "",
      dateOfBirth: item.dateOfBirth ?? "",
      streetAddress: "",
      barangay: "",
      cityMunicipality: "",
      province: "",
      zipCode: "",
      emailAddress: "",
      mobileNumber: "",
      eSign: "",
      employmentCompany: "",
      employeeNumber: "",
      employeePosition: "",
      dateHired: "",
      employmentType: "",
      orgContactNumber: "",
      orgAddress: "",
      authorizedESig: "",
      authorizedSignatory: "",
      cardLogo: item.cardLogo,
      cardBackground: item.cardBackground,
      watermarkLogoUrl: "",
      emergencyName: "",
      emergencyAddress: "",
      emergencyMobileNumber: "",
      verifiedIds: [],
      dateIssued: item.dateIssued,
      payor: "",
      accountNumber: item.accountNumber ?? "",
      accountType: item.accountType ?? "",
      principalName: item.principalName ?? "",
      policyNumber: item.policyNo ?? "",
      showID: "",
      nameOnCard: item.nameOnCard ?? "",
      coverageStartDate: item.coverageStartDate ?? "",
      coverageEndDate: item.coverageEndDate ?? "",
      statusMovementDate: item.statusMovementDate ?? "",
      maximumCoverageLimit: item.maximumCoverageLimit ?? "",
      plan: item.plan ?? "",
      payorType: item.payorType ?? "",
      relationship: item.relationship ?? "",
      dependents: item.dependents ?? [],
      idCardType: item.idCardType,
      status: item.status ?? undefined, // plan status
    };
  };

  const memberDataArray: MemberDataForm[] =
    Array.isArray(data) && data.length > 0
      ? data.map(mapPayorMultipleIdToMemberDataForm)
      : [memberDataEmployee];

  const pairedCards = cards.map((card, idx) => ({
    card,
    memberData: memberDataArray[idx] ?? {},
  }));

  const sortedPairedCards = [...pairedCards].sort((a, b) => {
    if (a.card.type === "MemberCard") return 1;
    if (b.card.type === "MemberCard") return -1;
    return -1;
  });

  const lastOonaIndex = sortedPairedCards.findLastIndex(
    ({ card, memberData }) =>
      card.type === "MemberCard" && memberData.payorType === "OONA"
  );

  const memberCardsReversed = sortedPairedCards
    .filter(({ card }) => card.type === "MemberCard")
    .reverse();

  const otherCards = sortedPairedCards.filter(
    ({ card }) => card.type !== "MemberCard"
  );

  const finalCards = [...otherCards, ...memberCardsReversed];

  return (
    <div className="all-stacked-cards-container">
      <div
        className={`stacked-cards ${breakpoint} ${
          cards.length > 1 && "stacked"
        }`}
      >
        {finalCards.map(({ card, memberData }, index) => {
          const stackIndex = cards.length - 1 - index;
          const zIndex = index + 1;
          const topOffset = stackIndex * -10;

          const commonStyle = {
            zIndex,
            top: `${topOffset}px`,
          };

          const imgSrc = !isPayor
            ? index !== lastOonaIndex && memberCardsReversed.length > 1
              ? oonaCard
              : mediflexCard
            : isOona
            ? oonaCard
            : mediflexCard;

          return (
            <Fragment key={index}>
              {card.type === "MemberCard" ? (
                <div
                  className={`mediflex-card-content ${breakpoint} 
                            ${isOona ? "isOona" : ""}
                            ${cards.length > 1 ? "stack-card" : ""}`}
                  {...(cards.length > 1 && { style: commonStyle })}
                  onClick={() => {
                    showDialog({
                      dialogComponent: (
                        <MNViewMemberCardDetails
                          cards={cards}
                          memberDataArray={memberDataArray}
                        />
                      ),
                      hideCloseBtn: true,
                    });
                  }}
                >
                  <IonImg className="mdeflex-img-bg" src={imgSrc} />
                  <div
                    className={`mdeflex-img-company-container
                      ${isOona ? "oona" : ""}`}
                  >
                    {memberData?.cardLogo && !isEmpty(memberData.cardLogo) ? (
                      <IonImg
                        className={
                          isOona
                            ? "mdeflex-img-company oona"
                            : "mdeflex-img-company"
                        }
                        src={memberData.cardLogo}
                      />
                    ) : isOona ? (
                      <IonImg
                        className={"mdeflex-img-company oona"}
                        src={
                          "https://mediflex-upload.s3.ap-southeast-1.amazonaws.com/Organization_176/Logos/Oona%20Logo%203%20(1).png"
                        }
                      />
                    ) : (
                      <SiteLogo className="mdeflex-img-company placeholder" />
                    )}
                  </div>

                  <div className="mdeflex-img-company-container-watermark">
                    {authUser &&
                    authUser.account &&
                    includes(
                      authUser.account.name.toLowerCase(),
                      "medilink"
                    ) ? (
                      <MNIWatermark className="mdeflex-img-company-watermark mniDefault" />
                    ) : memberData?.watermarkLogoUrl &&
                      !isEmpty(memberData.watermarkLogoUrl) ? (
                      !isOona && (
                        <IonImg
                          className="mdeflex-img-company-watermark"
                          src={memberData.watermarkLogoUrl}
                        />
                      )
                    ) : memberData?.cardLogo &&
                      !isEmpty(memberData.cardLogo) ? (
                      !isOona && (
                        <IonImg
                          className="mdeflex-img-company-watermark"
                          src={memberData.cardLogo}
                        />
                      )
                    ) : (
                      !isOona && (
                        <SiteLogo className="mdeflex-img-company-watermark placeholder" />
                      )
                    )}
                  </div>

                  <div className="member-id-card-info" key={index}>
                    <div className="id-card-number-name-cntnr">
                      <IonLabel
                        className={isOona ? `member-id oona` : `member-id`}
                      >
                        {isOona
                          ? formatCardNumberSpace(memberData?.cardNumber ?? "")
                          : maskNumber(memberData?.cardNumber ?? "")}
                      </IonLabel>
                      <IonLabel className="member-id-name">
                        {formatToTitleCase(memberData?.nameOnCard ?? "")}
                      </IonLabel>
                    </div>

                    {!isOona && (
                      <IonLabel className="member-id-org-name">
                        {authUser?.account.name || ""}
                      </IonLabel>
                    )}

                    {memberData?.accountType === "Dependent" && (
                      <IonLabel className="member-id-org-name">
                        {`Principal: ${formatToTitleCase(
                          memberData?.principalName || "-"
                        )}`}
                      </IonLabel>
                    )}
                  </div>
                </div>
              ) : card.frontSrc && !isEmpty(card.frontSrc) ? (
                <IonImg
                  className={`mdeflex-other-card ${
                    cards.length > 1 ? "stack-card" : ""
                  }`}
                  style={commonStyle}
                  src={card.frontSrc}
                />
              ) : null}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default MNStackedCard;
