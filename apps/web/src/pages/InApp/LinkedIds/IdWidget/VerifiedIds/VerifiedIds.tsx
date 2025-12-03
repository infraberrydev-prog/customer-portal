import "./VerifiedIds.scss";
import { IonIcon, IonLabel } from "@ionic/react";
import { addOutline } from "ionicons/icons";
import { NoIDsIcon } from "assets/index";
import { filter, isEmpty } from "lodash";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";
import { useIdWidgetStore } from "../useIdWidgetStore";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useHandleClickAddId } from "../useHandleClickAddId";
import { useMemberCardStore } from "pages/InApp/Home/EmployeeView/store";
// import { useMNPagination } from "utils/hooks/useMNPagination";
import { MNButton } from "components/MNButton/MNButton";
import { OtherCards } from "pages/InApp/Home/EmployeeView/provider";
import { RENDER_PAGE_IDS } from "../config";
import { RenderCard } from "components/MNStackedCard/MNViewCardDetails/RenderCard";
import ROUTES_URL from "routes/constants/routes";
// import MNPagination from "components/MNPagination/MNPagination";
import MNViewCardDetails from "components/MNStackedCard/MNViewCardDetails/MNViewCardDetails";
import VerifiedIdsContainer from "./VerifiedIdsContainer/VerifiedIdsContainer";
import { useAuthStore } from "stores/global/auth";

const VerifiedIds = ({
  viewProfile = false,
}:{
  viewProfile?: boolean;
}) => {
  const { setRenderPage } = useIdWidgetStore();
  const { goTo } = useNavigateAnimation();
  const { showDialog } = useMNDialogStore();
  const { isPayor } = useAuthStore();
  const { idCards } = useMemberCardStore();
  const breakpoint = useBreakpoint(); 
  const { referralCards = [], memberCards, otherCards = [] } = idCards || {};
  const verifiedOtherCards = filter(otherCards, (id: OtherCards) => id.isVerified);
  const isPhilHealthVerified = !isEmpty(verifiedOtherCards);

  // const {
  //   page,
  //   handleSetTotalPages,
  //   totalPages,
  //   totalRows,
  //   handleSetTotalRows,
  //   handPageClick,
  //   handleNextPage,
  //   handlePrevPage,
  // } = useMNPagination();

  const formattedCards = [
    ...referralCards,
    ...(memberCards.mediflexCard ? memberCards.mediflexCard : []),
    ...(memberCards.payorCard ? memberCards.payorCard : []),
    ...verifiedOtherCards
  ];

  const displayCards = {
    referralCards: referralCards || [],
    memberCards: {
      mediflexCard: isPayor ? [] : memberCards.mediflexCard,
      payorCard: memberCards.payorCard,
    },
    dependentCards: {
      mediflexCard: [],
      payorCard: [],
    },
    otherCards: verifiedOtherCards || [],
  };

  const handleRedirect = () => {
    goTo(ROUTES_URL.memberLinkedIds.verifyAnId);
  };

  const { handleClickAddId } = useHandleClickAddId(handleRedirect);

  const handleClickDetails = (selectedIndex: number) => {
    // const cardsPerPage = 3; // Since we're showing 3 cards per page
    // const actualIndex = (page - 1) * cardsPerPage + selectedIndex;
    showDialog({
      dialogComponent: (
        <MNViewCardDetails
          cards={displayCards}
          initialIndex={selectedIndex + 1}
        />
      ),
      hideCloseBtn: true,
    });
  };

  return (
    <div className={`verified-ids ${breakpoint}`}>
      <div className={`mn-flex item-center between wrap gap-4 ${breakpoint}`}>
        {viewProfile ? (
          <IonLabel className="verified-ids-title linked">Linked IDs</IonLabel>
        ) : (
          <IonLabel className="verified-ids-title">Verified IDs</IonLabel>
        )}
        {viewProfile ? (
          <MNButton
            className={`add-ids-btn ${breakpoint}`}
            fill="outline"
            color="primary"
            onClick={() => {
              setRenderPage(RENDER_PAGE_IDS.verified);
              goTo(ROUTES_URL.memberLinkedIds.index);
            }}
          >
            View Your Linked IDs
          </MNButton>
        ) : (
          <MNButton
            className={`add-ids-btn verified ${
              isPhilHealthVerified ? "disabled" : ""
            } ${breakpoint}`}
            fill={isPhilHealthVerified ? "default" : "outline"}
            color="primary"
            disabled={isPhilHealthVerified}
            onClick={() => {
              handleClickAddId({ module: "verifyid" });
            }}
          >
            <IonIcon src={addOutline} />
            Verify an ID
          </MNButton>
        )}
      </div>

      {!isEmpty(formattedCards) ? (
        <div className="verified-ids-list">
          {formattedCards.map((card, index) => (
            !isEmpty(card) && (
              <div 
                className="verified-ids-widget"
                key={index}
              >
                <div
                  className="verified-ids-card-container"
                  onClick={() => {
                    handleClickDetails(index);
                  }}
                >
                  <RenderCard
                    key={index}
                    card={card}
                    displayCard={card.type}
                    index={index}
                  />
                </div>
                <VerifiedIdsContainer
                  card={card}
                  cardDisplay={card.type}
                />
              </div>
            )
          ))}
        </div>
      ) : (
        <div className={`no-ids ${breakpoint}`}>
          <NoIDsIcon className="no-ids-image" />
          <IonLabel className="no-ids-label">No Verified IDs yet</IonLabel>
        </div>
      )}
      {/* {!isEmpty(formattedCards) ? (
        <MNPagination
          totalRows={totalRows}
          currentPage={page ?? 1}
          totalPages={totalPages || 1}
          onNextPage={handleNextPage}
          onPrevPage={handlePrevPage}
          onPageClick={handPageClick}
          displayPerPage={3}
        />
      ) : (
        <></>
      )} */}
    </div>
  );
};

export default VerifiedIds;
