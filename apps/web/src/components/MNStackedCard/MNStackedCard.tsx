import "./MNStackedCard.scss";
import { IonLabel, IonImg } from "@ionic/react";
// import mediflexCard from "assets/banners/mediflexCard.png";
// import oonaCard from "assets/banners/oonaCard.png";
import { MNIWatermark, SiteLogo } from "../../assets";
import { includes } from "lodash";
import { Fragment } from "react";
import { useBreakpoint } from "utils/global";
import { useAuthStore } from "stores/global/auth";
import { useMNDialogStore } from "components/MNDialog/store";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import { MemberDataForm } from "pages/InApp/Home/EmployeeView/MemberCard/provider";
import { formatCardNumberSpace } from "utils/lib/common";
import isEmpty from "lodash/isEmpty";
import MNViewMemberCardDetails from "./MNViewMemberCardDetails/MNViewMemberCardDetails";
import { IS_DEMO } from "types/Global/constants";
import MetroDentalLogo from "assets/products/MetroDental/metrodental-logo.svg";

export type CardTypes = "MemberCard" | "DependentCard" | "OtherCard" | "ReferralCard";
export interface iMNStackedCardDetails {
  type: CardTypes;
  frontSrc?: string;
  backSrc?: string;
  idNumber?: string;
  idCardType?: string;
  brandName?: string;
}
interface iMNStackedCard {
  cards: iMNStackedCardDetails[];
  data?: MemberDataForm[];
}

const MNStackedCard = ({ cards, data }: iMNStackedCard) => {
  const { showDialog } = useMNDialogStore();
  const { authUser, authMultiplePolicy } = useAuthStore();
  const breakpoint = useBreakpoint();
  const { isOona } = useSubdomainStore();

  const memberDataArray = data as MemberDataForm[];
  const pairedCards = cards.map((card, idx) => ({
    card,
    memberData: memberDataArray[idx] ?? {},
  }));

  const sortedPairedCards = [...pairedCards].sort((a, b) => {
    if (a.card.type === "MemberCard") return 1;
    if (b.card.type === "MemberCard") return -1;
    return -1;
  });

  const memberCardsReversed = sortedPairedCards
    .filter(({ card }) => card.type === "MemberCard")
    .reverse();

  const otherCards = sortedPairedCards.filter(
    ({ card }) => card.type !== "MemberCard" && card.type !== "ReferralCard"
  );

  const referralCards = sortedPairedCards.filter( 
    ({ card }) => card.type === "ReferralCard"
  );

  const finalCards = [...otherCards, ...memberCardsReversed, ...referralCards];
  // const finalCards = [...otherCards, ...memberCardsReversed];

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

          return (
            <Fragment key={index}>
              {card.type === "MemberCard" || card.type === "ReferralCard" ? (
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
                  {card.type === "ReferralCard" && authMultiplePolicy ? (
                    <>
                      <IonImg
                        className="mdeflex-img-bg"
                        src={memberData.cardBackground}
                      />
                      <div className={`mdeflex-img-company-container ${breakpoint}`}>
                        <IonImg
                          className={`mdeflex-img-company ${breakpoint}`}
                          src={MetroDentalLogo}
                        />
                      </div>
                      <div className="mdeflex-img-company-container-watermark referral">
                        <IonImg
                          className="mdeflex-img-company-watermark referral"
                          src={MetroDentalLogo}
                        />
                      </div>
                      <div className="member-id-card-info referral">
                        <div className="id-card-number-name-cntnr">
                          <IonLabel className="member-id-name">
                            {authMultiplePolicy[0].mediflexId.personalInfo.nameOnCard?.toUpperCase()}
                          </IonLabel>
                        </div>        
                        <IonLabel className="member-id-org-name rep">
                          AUTHORIZED REPRESENTATIVE
                        </IonLabel>
                      </div>
                    </>
                  ):(
                    <>
                      <IonImg
                        className="mdeflex-img-bg"
                        src={memberData.cardBackground}
                      />
                      <div
                        className={`mdeflex-img-company-container
                          ${
                            memberData.idCardType === "OONA"
                              ? IS_DEMO
                                ? "demo"
                                : "oona"
                              : ""
                          }`}
                      >
                        {memberData?.cardLogo && !isEmpty(memberData.cardLogo) && (
                          <IonImg
                            className={
                              memberData.idCardType === "OONA"
                                ? `mdeflex-img-company ${IS_DEMO ? "demo" : "oona"}`
                                : IS_DEMO && memberData.idCardType !== "mediflex"
                                ? "demo"
                                : `mdeflex-img-company ${breakpoint}`
                            }
                            src={memberData.cardLogo}
                          />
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
                        ) : memberData?.cardWatermark &&
                          !isEmpty(memberData.cardWatermark) ? (
                          memberData.idCardType !== "OONA" && (
                            <IonImg
                              className="mdeflex-img-company-watermark"
                              src={memberData.cardWatermark}
                            />
                          )
                        ) : memberData?.cardLogo &&
                          !isEmpty(memberData.cardLogo) ? (
                          memberData.idCardType !== "OONA" && (
                            <IonImg
                              className="mdeflex-img-company-watermark"
                              src={memberData.cardLogo}
                            />
                          )
                        ) : (
                          memberData.idCardType !== "OONA" && (
                            <SiteLogo className="mdeflex-img-company-watermark placeholder" />
                          )
                        )}
                      </div>
                      <div className="member-id-card-info" key={index}>
                        <div className="id-card-number-name-cntnr">
                          <IonLabel
                            className={isOona ? `member-id oona` : `member-id`}
                          >
                            {formatCardNumberSpace(memberData?.cardNumber ?? "")}
                          </IonLabel>
                          <IonLabel className="member-id-name">
                            {memberData?.nameOnCard?.toUpperCase() ?? ""}
                          </IonLabel>
                        </div>
                        {!isOona && !IS_DEMO && (
                          <IonLabel className="member-id-org-name">
                            {authUser?.account.name || ""}
                          </IonLabel>
                        )}
                        {memberData?.accountType === "Dependent" && (
                          <IonLabel
                            className={`member-id-org-name principal ${
                              memberData.idCardType === "OONA" || IS_DEMO
                                ? "oona"
                                : ""
                            }`}
                          >
                            {`PRINCIPAL: 
                              ${memberData?.principalName?.toUpperCase() ?? "-"}
                            `}
                          </IonLabel>
                        )}
                      </div>
                    </>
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
