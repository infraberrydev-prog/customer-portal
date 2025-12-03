import "./MNStackedCard.scss";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";
import { isEmpty } from "lodash";
import { RenderCard } from "./MNViewCardDetails/RenderCard";
import { StackCards } from "pages/InApp/Home/EmployeeView/provider";
import MNViewCardDetails from "./MNViewCardDetails/MNViewCardDetails";

export type CardTypes = "MemberCard" | "DependentCard" | "OtherCard" | "ReferralCard";
interface iMNStackedCard {
  cards: StackCards;
}

const MNStackedCard = ({ cards }: iMNStackedCard) => {
  const breakpoint = useBreakpoint();
  const { showDialog } = useMNDialogStore();
  
  const { referralCards = [], memberCards, dependentCards, otherCards = [] } = cards || {};
  const finalCards = [
    ...(!isEmpty(referralCards) ? referralCards : []),
    ...(!isEmpty(memberCards?.mediflexCard) ? memberCards.mediflexCard : []),
    ...(!isEmpty(memberCards?.payorCard) ? memberCards.payorCard : []), 
    ...(!isEmpty(dependentCards.mediflexCard) ? dependentCards.mediflexCard : []),
    ...(!isEmpty(dependentCards.payorCard) ? dependentCards.payorCard : []), 
    ...otherCards,
  ];

  return (
    <div className="all-stacked-cards-container">
      <div
        className={`stacked-cards ${breakpoint} 
                 ${finalCards.length > 1 ? "stacked" : "no-stack"}
                 ${referralCards.length > 0 ? "has-referrals" : "no-referrals"}
                `}
        onClick={() => {
          showDialog({
            dialogComponent: (
              <MNViewCardDetails 
                cards={cards}
              />
            ),
            hideCloseBtn: true,
          });
        }}
      >
        {finalCards.slice(0, 3).map((card, index) => (
          <RenderCard
            key={index}
            card={card}
            displayCard={card.type}
            index={index}
            zIndex={finalCards.length - index}
            mode="stack"
          />
        ))}
      </div>
    </div>
  );
};

export default MNStackedCard;
