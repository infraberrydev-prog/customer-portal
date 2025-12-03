import "./DependentsId.scss";
import { IonLabel } from "@ionic/react";
import { NoIDsIcon } from "assets";
import { useBreakpoint } from "utils/global";
import { isEmpty } from "lodash";
import { useMemberCardStore } from "pages/InApp/Home/EmployeeView/store";
import { useMNDialogStore } from "components/MNDialog/store";
import MNViewCardDetails from "components/MNStackedCard/MNViewCardDetails/MNViewCardDetails";
import { RenderCard } from "components/MNStackedCard/MNViewCardDetails/RenderCard";
import DependentIdsContainer from "./DependentIdsContainer/DependentIdsContainer";
// import MNPagination from "components/MNPagination/MNPagination";
// import { useMNPagination } from "utils/hooks/useMNPagination";

const DependentsId = () => {
  // const { isPrincipalAccount } = useAuthStore();
  // const { setDependents, setDependentMemberCardDetails } = useMemberDependentsStore();
  const breakpoint = useBreakpoint();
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
  const { idCards } = useMemberCardStore();
  const { showDialog } = useMNDialogStore();
  // const { renderPage } = useIdWidgetStore();

  const dependentIds = idCards.dependentCards || [];

  // useEffect(() => {
  //   if (idCards.dependentCards && !isEmpty(idCards.dependentCards)) {
  //     handleSetTotalRows(dependentDataResp.length);
  //     handleSetTotalPages(Math.ceil(dependentDataResp.length / 3));
  //   }
  // }, [idCards, breakpoint]);

  // if (renderPage !== RENDER_PAGE_IDS.dependent) return;

  // // !note: FE handle this -> Ask BE to Refactor their API
  // const paginatedIds = useMemo(() => {
  //   return dependentDataResp && !isEmpty(dependentDataResp)
  //     ? dependentDataResp.slice((page - 1) * 3, page * 3)
  //     : [];
  // }, [page, dependentDataResp]);

  const formattedCards = [
    ...(dependentIds.mediflexCard ? dependentIds.mediflexCard : []),
    ...(dependentIds.payorCard ? dependentIds.payorCard : []),
  ];

  const displayCards = {
    referralCards: [],
    memberCards: {
      mediflexCard: [],
      payorCard: [],
    },
    dependentCards: {
      mediflexCard: dependentIds.mediflexCard,
      payorCard: dependentIds.payorCard,
    },
    otherCards: [],
  };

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
    <div className={`dependent-ids ${breakpoint}`}>
      <div className={`mn-flex item-center between wrap gap-4 ${breakpoint}`}>
        <IonLabel className="dependent-ids-title">Dependent IDs</IonLabel>
      </div>
      {!isEmpty(dependentIds) ? (
        <div className="dependent-ids-list">
        {formattedCards.map((card, index) => (
          !isEmpty(card) && (
            <div 
              className="dependent-ids-widget"
              key={index}
            >
              <div
                className="dependent-ids-card-container"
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
              <DependentIdsContainer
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
          <IonLabel className="no-ids-label">No Linked Dependents ID</IonLabel>
        </div>
      )}
      {/* {!isEmpty(paginatedIds) ? (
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

export default DependentsId;
