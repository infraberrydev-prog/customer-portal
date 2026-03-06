import "./OthersId.scss";
import { useMemo, useEffect } from "react";
import { IonLabel, IonIcon, IonSpinner } from "@ionic/react";
import { addOutline } from "ionicons/icons";
import { NoIDsIcon } from "assets/index";
import { AxiosError } from "axios";
import { useBreakpoint } from "utils/global";
import { isEmpty, compact, filter } from "lodash";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { MNButton } from "components/MNButton/MNButton";
import { useAuthStore } from "stores/global/auth";
import { useMNDialogStore } from "components/MNDialog/store";
import { useMemberEditIdStore } from "../../EditAnId/store";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useMNPagination } from "utils/hooks/useMNPagination";
import { useHandleClickAddId } from "../useHandleClickAddId";
import { useMemberCardStore } from "pages/InApp/Home/EmployeeView/store";
import { useUpdateLinkedIds } from "utils/hooks/useFetchLinkedIds";
import { memberDeleteLinkedId } from "services/memberManagement";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { OtherCards } from "pages/InApp/Home/EmployeeView/provider";
import { RenderCard } from "components/MNStackedCard/MNViewCardDetails/RenderCard";
import { DEFAULT_DATE_FORMAT } from "utils/lib/validations";
import ROUTES_URL from "routes/constants/routes";
import dayjs from "dayjs";
import DeleteIdConfirmation from "../../DeleteIdConfirmation/DeleteIdConfirmation";
import MNActionCell from "components/Table/MNActionCell/MNActionCell";
import MNThumbnailPhotoPreview from "components/MNThumbnailPhotoPreview/MNThumbnailPhotoPreview";
import MNPagination from "components/MNPagination/MNPagination";
import WarningLogOut from "routes/WarningLogOut";
import MNViewCardDetails from "components/MNStackedCard/MNViewCardDetails/MNViewCardDetails";
import { useFormsStore } from "stores/global/forms";

const OtherIds = () => {
  const { authUser } = useAuthStore();
  const { showDialog, hideDialog } = useMNDialogStore();
  const { setMemberEditIdDetails } = useMemberEditIdStore();
  const { updateLinkedIds, isFetchingMemberLinkedIdList } = useUpdateLinkedIds();
  const { setFormLoading } = useFormsStore();
  const { goTo } = useNavigateAnimation();
  const { idCards } = useMemberCardStore();
  const { otherCards = [] } = idCards || {};
  const nonVerifiedOtherCards = filter(otherCards, (id: OtherCards) => !id.isVerified);
  const breakpoint = useBreakpoint();
  const numberOfIdDisplay = 5;

  const isDisabled = isEmpty(
    compact(filter(otherCards, (id: OtherCards) => !id.isVerified))
  );

  const {
    page,
    handleSetTotalPages,
    totalPages,
    totalRows,
    handleSetTotalRows,
    handPageClick,
    handleNextPage,
    handlePrevPage,
  } = useMNPagination();

  const paginatedOtherIds = useMemo(() => {
    return nonVerifiedOtherCards.slice((page - 1) * numberOfIdDisplay, page * numberOfIdDisplay);
  }, [page, nonVerifiedOtherCards]);

  const displayCards = {
    referralCards: [],
    memberCards: {
      mediflexCard: [],
      payorCard: [],
    },
    dependentCards: {
      mediflexCard: [],
      payorCard: [],
    },
    otherCards: nonVerifiedOtherCards || [],
  };

  const handleRedirect = () => {
    return goTo(ROUTES_URL.memberLinkedIds.linkAnId);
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
  
  const removeSelectedFile = async (linkedId: OtherCards) => {
    setFormLoading(true);
    try {
      const response = await memberDeleteLinkedId({
        memberExternalID: authUser?.profile.id ?? "",
        idNumber: linkedId.idNo,
        idType: linkedId.idType,
      });
      if (response.status.success) {        
        await updateLinkedIds();
        showToast("success", {
          message: "Successfully deleted a Linked ID!",
        });
      }
      hideDialog();
    } catch (error) {
      const respError = (error as unknown as AxiosError).response?.data as {
        message: string;
        statusCode: number;
      };
      if (respError.statusCode === 440) {
        showDialog({
          dialogComponent: 
            <WarningLogOut 
              title="Session Time Out"
              label="Your session has ended automatically due to inactivity. Please log in again."
            />, 
          hideCloseBtn: true 
        });
      }
    } finally {
      setFormLoading(false);
    }
  };

  useEffect(() => {
    if (nonVerifiedOtherCards.length) {
      handleSetTotalRows(nonVerifiedOtherCards.length);
      handleSetTotalPages(Math.ceil(nonVerifiedOtherCards.length / numberOfIdDisplay));
    }
  }, [nonVerifiedOtherCards]);

  return (
    <div className={`other-cards ${breakpoint}`}>
      <div className="mn-flex item-center between wrap gap-4">
        <div className="other-ids-title"> Other IDs </div>
        {nonVerifiedOtherCards.length > 0 && (
          <MNButton
            className="add-ids-btn"
            fill="outline"
            color="primary"
            disabled={isDisabled}
            onClick={() => {
              handleClickAddId({ module: "linkanid" });
            }}
          >
            <> <IonIcon src={addOutline} /> Link an ID </>
          </MNButton>
        )}
      </div>
      <div className={`other-ids-list ${breakpoint}`}>
      {isFetchingMemberLinkedIdList ? 
        <div className="center-spinner">
          <IonSpinner color="primary" />
        </div>
      : paginatedOtherIds.length > 0 ? (
        paginatedOtherIds.map((card, index) => {
          const btns = [
            {
              label: "Edit",
              onClickFn: () => {
                setMemberEditIdDetails(card);
                goTo(ROUTES_URL.memberLinkedIds.editAnId);
              },
            },
            {
              label: "Delete",
              onClickFn: async () => {
                showDialog({
                  hideCloseBtn: true,
                  dialogComponent: (
                    <DeleteIdConfirmation
                      onConfirm={() => removeSelectedFile(card)}
                    />
                  ),
                });
              },
            },
          ];

          return (
            <div className="other-ids-widget" key={`${card.idNo}_${index}`}>
              <div
                className="other-ids-card-container"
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
              <div className={`other-ids-widget-container ${breakpoint}`}>
                <div className="other-ids-container">
                  <div className="other-ids-header">
                    <IonLabel className="other-ids-title">
                      {card.description}
                    </IonLabel>
                    <MNActionCell btnActionItems={btns} />
                  </div>
                  <div className="other-ids-details-contents">
                    <MNKeyValuePair
                      keyText="ID Number"
                      value={card.idNo}
                    />
                    <MNKeyValuePair
                      keyText="Date Added"
                      value={dayjs(card.dateCreated).isValid()
                        ? dayjs(card.dateCreated)
                            .format(DEFAULT_DATE_FORMAT)
                            .toUpperCase()
                        : "-"
                      }
                    />
                    <div className="mn-flex column gap-8">
                      <div className="other-card-title">ID Photos</div>
                      <div className="mn-flex gap-8 id-photo">
                        {card.frontIdUrl && !isEmpty(card.frontIdUrl) && (
                          <MNThumbnailPhotoPreview
                            image={card.frontIdUrl || ""}
                            title={card.description}
                            className="profile-image-thumbnails"
                          />
                        )}
                        {card.backIdUrl && !isEmpty(card.backIdUrl) && (
                          <MNThumbnailPhotoPreview
                            image={card.backIdUrl || ""}
                            title={card.description}
                            className="profile-image-thumbnails"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })
      ) : ( // NO IDs Handler
        <div className={`no-ids ${breakpoint}`}>
          <NoIDsIcon className="no-ids-image" />
          <IonLabel className="no-ids-label"> No linked IDs yet. </IonLabel>
          <MNButton
            className="no-ids-btn"
            fill="outline"
            color="primary"
            onClick={() => {
              handleClickAddId({ module: "verifyid" });
            }}
            children={
              <>
                <IonIcon src={addOutline} />
                Link an ID
              </>
            }
          />
        </div>
      )}
      </div>
      {!isEmpty(nonVerifiedOtherCards) ? (
        <MNPagination
          totalRows={totalRows}
          currentPage={page ?? 1}
          totalPages={totalPages || 1}
          onNextPage={handleNextPage}
          onPrevPage={handlePrevPage}
          onPageClick={handPageClick}
          displayPerPage={numberOfIdDisplay}
        />
      ) : (
        <></>
      )}
    </div>
  );
};

export default OtherIds;