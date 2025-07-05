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
import { useMemberAccountDetailsStore } from "../../pages/InApp/Home/EmployeeView/store";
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
  const { memberAccountDetails } = useMemberAccountDetailsStore();
  // const memberData = useMemberData();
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
      logoUrl: "",
      watermarkLogoUrl: "",
      emergencyName: "",
      emergencyAddress: "",
      emergencyMobileNumber: "",
      verifiedIds: [],
      dateIssued: "",
      payor: "",
      accountNumber: item.accountNumber ?? "",
      accountType: item.accountType ?? "",
      principalName: item.principalName ?? "",
      policyNumber: item.policyNo ?? "",
      showID: "",
      nameOnCard: item.nameOnCard ?? "",
      coverageStartDate: item.coverageStartDate ?? "",
      coverageEndDate: item.coverageEndDate ?? "",
      maximumCoverageLimit: item.maximumCoverageLimit ?? "",
      plan: item.plan ?? "",
      dependents: item.dependents ?? [],
    };
  };

  const memberDataArray: MemberDataForm[] = (data ?? []).map(
    mapPayorMultipleIdToMemberDataForm
  );

  const pairedCards = cards.map((card, idx) => ({
    card,
    memberData: memberDataArray[idx] ?? {},
  }));

  const sortedPairedCards = [...pairedCards].sort((a, b) => {
    if (a.card.type === "MemberCard") return 1;
    if (b.card.type === "MemberCard") return -1;
    return -1;
  });

  console.log(memberDataArray, "memberDataArray");
  return (
    <div className="all-stacked-cards-container">
      <div
        className={`stacked-cards ${breakpoint} ${
          cards.length > 1 && "stacked"
        }`}
      >
        {sortedPairedCards.map(({ card, memberData }, index) => {
          const stackIndex = cards.length - 1 - index;
          const zIndex = index + 1;
          const topOffset = stackIndex * -10;

          const commonStyle = {
            zIndex,
            top: `${topOffset}px`,
          };

          return (
            <Fragment key={index}>
              {card.type === "MemberCard" ? (
                <div
                  className={`mediflex-card-content ${breakpoint}  ${
                    isOona && "isOona"
                  }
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
                  <IonImg
                    className="mdeflex-img-bg"
                    src={isOona ? oonaCard : mediflexCard}
                  />
                  <div
                    className={
                      isOona
                        ? "mdeflex-img-company-container oona"
                        : "mdeflex-img-company-container"
                    }
                  >
                    {memberData?.logoUrl && !isEmpty(memberData.logoUrl) ? (
                      <IonImg
                        className={
                          isOona
                            ? "mdeflex-img-company oona"
                            : "mdeflex-img-company"
                        }
                        src={memberData.logoUrl}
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
                    ) : memberData?.logoUrl && !isEmpty(memberData.logoUrl) ? (
                      !isOona && (
                        <IonImg
                          className="mdeflex-img-company-watermark"
                          src={memberData.logoUrl}
                        />
                      )
                    ) : (
                      !isOona && (
                        <SiteLogo className="mdeflex-img-company-watermark placeholder" />
                      )
                    )}
                  </div>
                  {!isPayor ? (
                    <div className="member-id-card-info">
                      <div className="id-card-number-name-cntnr">
                        <IonLabel
                          className={isOona ? `member-id oona` : `member-id`}
                        >
                          {isOona
                            ? formatCardNumberSpace(
                                memberData?.cardNumber || ""
                              )
                            : maskNumber(memberData?.cardNumber || "")}
                        </IonLabel>
                        <IonLabel className="member-id-name">
                          {formatToTitleCase(memberData.firstName)}{" "}
                          {memberData.middleName
                            ? `${formatToTitleCase(
                                memberData.middleName?.charAt(0)
                              )}.`
                            : ""}{" "}
                          {formatToTitleCase(memberData.lastName)}
                          {memberData.suffix
                            ? ` ${formatToTitleCase(memberData.suffix)}`
                            : ""}
                        </IonLabel>
                      </div>

                      {!isOona && (
                        <IonLabel className="member-id-org-name">
                          {authUser?.account.name}{" "}
                        </IonLabel>
                      )}
                      {authUser?.accountDetails &&
                        authUser?.accountDetails?.accountType ===
                          "Dependent" && (
                          <IonLabel className="member-id-org-name">
                            {`Principal: ${
                              formatToTitleCase(
                                memberAccountDetails?.principalName
                              ) ?? "-"
                            }`}
                          </IonLabel>
                        )}
                    </div>
                  ) : (
                    <div className="member-id-card-info" key={index}>
                      <div className="id-card-number-name-cntnr">
                        <IonLabel
                          className={isOona ? `member-id oona` : `member-id`}
                        >
                          {isOona
                            ? formatCardNumberSpace(data?.[0]?.idNo ?? "")
                            : maskNumber(data?.[0]?.idNo ?? "")}
                        </IonLabel>
                        <IonLabel className="member-id-name">
                          {formatToTitleCase(data?.[0]?.nameOnCard ?? "")}
                        </IonLabel>
                      </div>

                      {!isOona && (
                        <IonLabel className="member-id-org-name">
                          {authUser?.account.name || ""}
                        </IonLabel>
                      )}

                      {authUser?.accountDetails?.accountType ===
                        "Dependent" && (
                        <IonLabel className="member-id-org-name">
                          {`Principal: ${formatToTitleCase(
                            memberAccountDetails?.principalName || "-"
                          )}`}
                        </IonLabel>
                      )}
                    </div>
                  )}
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
