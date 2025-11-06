import "./MNStackedCard.scss";
import { IonImg } from "@ionic/react";
import { Fragment } from "react";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import { isEmpty } from "lodash";
import { mediflexCard, payorCard, referralCards, otherCards, stackCards } from "pages/InApp/Home/EmployeeView/provider";
import ReferralCard from "pages/InApp/Home/EmployeeView/ReferralCard/ReferralCard";
import MemberCard from "pages/InApp/Home/EmployeeView/MemberCard/MemberCard";
import MNViewCardDetails from "./MNViewCardDetails/MNViewCardDetails";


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
  // cards: iMNStackedCardDetails[];  // TO DO: refactor IdWidgetMultiplePolicy
  cards: stackCards[];
  // data?: MemberDataForm[];
}

const MNStackedCard = ({ cards }: iMNStackedCard) => {
  const { isOona } = useSubdomainStore();
  const { showDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();
  // const memberDataArray = data as MemberDataForm[];
  const { referralCard = [], memberCard, otherCard = [] } = cards[0] || {};
  const finalCards = [
    ...(!isEmpty(referralCard) ? referralCard : []),
    ...(!isEmpty(memberCard?.mediflexCard) ? [memberCard.mediflexCard] : []),
    ...(!isEmpty(memberCard?.payorCard) ? memberCard.payorCard : []),  
    ...otherCard,
  ];

  return (
    <div className="all-stacked-cards-container">
      <div
        className={`stacked-cards ${breakpoint} 
                 ${finalCards.length > 1 && "stacked"}
                 ${referralCard.length > 0 ? "has-referrals" : "no-referrals"}
                `}
        onClick={() => {
          showDialog({
            dialogComponent: (
              // <MNViewMemberCardDetails
              //   cards={cards}
              // />
              <MNViewCardDetails cards={cards} />
            ),
            hideCloseBtn: true,
          });
        }}
      >
        {finalCards.slice(0, 3).map((card, index) => {
          const displayCard = card.type;
          const stackIndex = index;
          const zIndex = finalCards.length - index;
          const topOffset = stackIndex * -10;
          const commonStyle = {
            zIndex,
            top: `${topOffset}px`,
          };

          if (displayCard === "ReferralCard") {
            const cardAppearance = card as referralCards;
            return (
              <Fragment key={index}>
                <div
                  className={`referral-card-container ${breakpoint}`}
                  style={commonStyle}
                >
                  <ReferralCard
                    data={{
                      name: cardAppearance.nameOnCard ?? "",
                      brandName: cardAppearance.brandName ?? "",
                      display: "stack",
                    }}
                  />
                </div>
              </Fragment>
            );
          }

          if (displayCard === "MemberCard") {
            if ("firstName" in card) {
              const cardAppearance = card as mediflexCard;
              return (
                <Fragment key={index}>
                  <div
                    className={`mediflex-card-content ${breakpoint} ${
                      isOona ? "isOona" : ""
                    } ${finalCards.length > 1 ? "stack-card" : ""}`}
                    style={commonStyle}
                  >
                    <MemberCard
                      data={{
                        nameOnCard: cardAppearance.nameOnCard,
                        cardNumber: cardAppearance.cardNumber,
                        accountType: displayCard,
                        cardLogo: cardAppearance.cardAsset.logo,
                        cardBackground: cardAppearance.cardAsset.background,
                        cardWatermark: cardAppearance.cardAsset.watermark,
                        employmentCompany: cardAppearance.employmentCompany,
                      }}
                      mode="widget"
                      type={cardAppearance.idCardType}
                    />
                  </div>
                </Fragment>
              );
            } else {
              const cardAppearance = card as payorCard;
              return (
                <Fragment key={index}>
                  <div
                    className={`payor-card-content ${breakpoint} ${
                      isOona ? "isOona" : ""
                    } ${finalCards.length > 1 ? "stack-card" : ""}`}
                    style={commonStyle}
                  >
                    <MemberCard
                      data={{
                        nameOnCard: cardAppearance.nameOnCard,
                        cardNumber: cardAppearance.cardNumber,
                        principalName: cardAppearance.principalName,
                        policyNumber: cardAppearance.policyNumber,
                        accountType: cardAppearance.accountType,
                        cardLogo: cardAppearance.cardAsset.logo,
                        cardBackground: cardAppearance.cardAsset.background,
                        cardWatermark: cardAppearance.cardAsset.watermark,
                        employmentCompany: cardAppearance.accountType === "Principal" 
                          ? cardAppearance.nameOnCard
                          : cardAppearance.principalName,
                        idCardType: cardAppearance.idCardType,
                      }}
                      mode="widget"
                      type={cardAppearance.idCardType}
                    />
                  </div>
                </Fragment>
              );
            }
          }

          if (displayCard === "OtherCard") {
            const cardAppearance = card as otherCards;
            return (
              <Fragment key={index}>
                <div
                  className={`other-card-container ${breakpoint}`}
                  style={commonStyle}
                >
                  <IonImg
                    className={`mdeflex-other-card ${
                      cards.length > 1 ? "stack-card" : ""
                    }`}
                    style={commonStyle}
                    src={cardAppearance.frontIdUrl}
                  />
                </div>
              </Fragment>
            );
          }

          return null;
        })}
      </div>
    </div>
  );
};

export default MNStackedCard;
