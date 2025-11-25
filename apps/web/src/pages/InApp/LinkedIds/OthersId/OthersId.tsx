import "./OthersId.scss";
import { useMemo, useEffect } from "react";
import { IonImg, IonLabel, IonIcon } from "@ionic/react";
import { addOutline } from "ionicons/icons";
import { NoIDsIcon } from "assets/index";
import { AxiosError } from "axios";
import { useBreakpoint } from "utils/global";
import { isEmpty, compact, filter } from "lodash";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { MNButton } from "components/MNButton/MNButton";
import { useAuthStore } from "stores/global/auth";
import { useInitAuthUser } from "utils/hooks/useInitAuthUser";
import { useMNDialogStore } from "components/MNDialog/store";
import { useMemberEditIdStore } from "../EditAnId/store";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useMNPagination } from "utils/hooks/useMNPagination";
import { MemberDataForm, useMediflexData } from "pages/InApp/Home/EmployeeView/MemberCard/provider";
import { checkConsent } from "services/auth";
// import { getIdUrlByType } from "pages/InApp/Profile/config";
import { iMemberLinkedId } from "types/User/users";
import { iMNStackedCardDetails } from "components/MNStackedCard/MNStackedCard";
import { ConsentModuleType } from "types/Global/global";
import { memberDeleteLinkedId } from "services/memberManagement";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { DEFAULT_DATE_FORMAT } from "utils/lib/validations";
import ROUTES_URL from "routes/constants/routes";
import dayjs from "dayjs";
import ShareInfoConsentDialog from "../ShareInfoConsentDialog/ShareInfoConsentDialog";
import DeleteIdConfirmation from "../DeleteIdConfirmation/DeleteIdConfirmation";
import MNViewMemberCardDetails from "components/MNStackedCard/MNViewMemberCardDetails/MNViewMemberCardDetails";
import MNActionCell from "components/Table/MNActionCell/MNActionCell";
import MNThumbnailPhotoPreview from "components/MNThumbnailPhotoPreview/MNThumbnailPhotoPreview";
import MNPagination from "components/MNPagination/MNPagination";
import WarningLogOut, { sessionTimeOut } from "routes/WarningLogOut";

const OtherIds = ({ cards }: {cards: iMemberLinkedId[]}) => {
  const { authUser } = useAuthStore();
  const { showDialog, hideDialog } = useMNDialogStore();
  const { setMemberEditIdDetails } = useMemberEditIdStore();
  const { handleRefetchUserData } = useInitAuthUser();
  const { goTo } = useNavigateAnimation();
  const memberData = useMediflexData() as MemberDataForm;
  const breakpoint = useBreakpoint();

  const isDisabled = isEmpty(
    compact(filter(cards, (id: iMemberLinkedId) => !id.isVerified))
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

  const numberOfIdDisplay = 5;

  const paginatedMemberLinkedIds = useMemo(() => {
    return cards
      .filter((card) => !card.isVerified)
      .slice((page - 1) * numberOfIdDisplay, page * numberOfIdDisplay);
  }, [page, cards]);

  const othersCards: iMNStackedCardDetails[] = useMemo(() => {
    return paginatedMemberLinkedIds
      .map((id) => ({
        type: "OtherCard",
        frontIdUrl: id.frontIdUrl || "",
        backIdUrl: id.backIdUrl || "",
      }));
  }, [paginatedMemberLinkedIds]);

  const handleRedirect = () => {
    return goTo(ROUTES_URL.memberLinkedIds.linkAnId);
  };

  const handleClickAddID = async ({
    module,
  }: {
    module: ConsentModuleType;
  }) => {
    try {
      const checkIDconsent = await checkConsent({
        memberId: String(authUser?.profile?.id),
        module: module,
      });
      if (checkIDconsent?.status) {
        handleRedirect();
      } /* else {   // TODO: no error handling on BE side for now
        showDialog({
          dialogComponent: (
            <ShareInfoConsentDialog onClickAgreeRoute={handleRedirect} module={module} memberId={String(authUser?.profile?.id)}/>
          ),
          hideCloseBtn: true,
        });
      } */
    } catch (error) {
      console.log("error -- ", error);
      const respError = (error as unknown as AxiosError).response?.data as {
        message: string;
        statusCode: number;
      };
      // TODO: no error handling on BE side for now
      if (respError.statusCode === 404) {
        showDialog({
          dialogComponent: (
            <ShareInfoConsentDialog
              onClickAgreeRoute={handleRedirect}
              module={module}
              memberId={String(authUser?.profile?.id)}
            />
          ),
          hideCloseBtn: true,
        });
      }
      if (respError.statusCode === 440) {
        showDialog({ 
          dialogComponent: 
            <WarningLogOut 
              title={sessionTimeOut.title}
              label={sessionTimeOut.label}
            />, 
          hideCloseBtn: true 
        });
      }
    }
  };

  const removeSelectedFile = async (linkedId: iMemberLinkedId) => {
    try {
      const response = await memberDeleteLinkedId({
        memberExternalID: authUser?.profile.id ?? "",
        idNumber: linkedId.cardNumber,
        idType: linkedId.type,
      });
      if (response.status.success) {
        showToast("success", {
          message: "Successfully deleted a Linked ID!",
        });
        handleRefetchUserData();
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
    }
  };

  useEffect(() => {
    if (cards.length) {
      const filteredCards = cards.filter((card) => !card.isVerified)
      handleSetTotalRows(filteredCards.length);
      handleSetTotalPages(Math.ceil(filteredCards.length / numberOfIdDisplay));
    }
  }, [cards]);

  return (
    <div className={`other-cards ${breakpoint}`}>
      <div className="mn-flex column gap-8 mn-card card-padding-24">
        <div className="mn-flex column gap-16">
          <div className="header-container">
            <div className={`header-container-row ${breakpoint}`}>
              {" "}
              {/* Tab Title */}
              <div className="profile-details-subtitle">
                Other IDs
              </div>
              {cards.length > 0 && (
                <MNButton
                className="add-ids-btn"
                fill="outline"
                color="primary"
                disabled={isDisabled}
                onClick={() => {
                  handleClickAddID({ module: "linkanid" });
                }}
              >
                {" "}
                <>
                  <IonIcon src={addOutline} />
                  Link an ID
                </>
              </MNButton>
              )}
            </div>
          </div>

          {paginatedMemberLinkedIds && paginatedMemberLinkedIds.length > 0 ? (
            paginatedMemberLinkedIds.map((linkedId, index) => {
              // const mapLogo = getIdUrlByType(linkedId.type);
              const btns = [
                {
                  label: "Edit",
                  onClickFn: () => {
                    setMemberEditIdDetails(linkedId);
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
                          onConfirm={() => removeSelectedFile(linkedId)}
                        />
                      ),
                    });
                  },
                },
              ];

              return (
                <div
                  className={`ids-container ${breakpoint}`}
                  key={`${linkedId.cardNumber}_${index}`}
                >
                  <div className="mn-flex row gap-16">
                    <div 
                      className="id-photo"
                      onClick={() => {
                        showDialog({
                          dialogComponent: (
                            <MNViewMemberCardDetails
                              cards={othersCards}
                              memberDataArray={[memberData]}
                              initialIndex={index + 1}
                            />
                          ),
                          hideCloseBtn: true,
                        });
                      }}
                    >
                      {" "} {/* ID Photo Front */}
                      <div className="id-photo-container">
                        {linkedId.frontIdUrl &&
                          !isEmpty(linkedId.frontIdUrl) && (
                            <IonImg
                              className="mm-id"
                              src={linkedId.frontIdUrl || ""}
                              onIonImgDidLoad={(event) => {
                                const ionImgEl = event.target as HTMLElement;
                                const realImg = ionImgEl.shadowRoot?.querySelector('img') as HTMLImageElement | null;
                                if (realImg) {
                                  const isLandscape = realImg.naturalWidth > realImg.naturalHeight;
                                  ionImgEl.classList.add(isLandscape ? "landscape" : "portrait");
                                }
                              }}
                            />
                          )
                        }
                      </div>
                    </div>
                    <div className="mn-card card-padding-16 mn-flex column gap-16">
                      <div className={`id-logo-verified-container ${breakpoint}`}>
                        <div className="id-contents">
                          {" "}
                          {/* ID Contents, i.e Company Name, Logo, Verification Status, Card Number, etc. */}
                          <div className="mn-flex row gap-16">
                            {/* Edit/Delete kebab button for Other ID */}
                            <div className="id-card-linked">
                              <div className="id-type-label">
                                {" "}
                                {linkedId.description}{" "}
                              </div>
                              <MNActionCell btnActionItems={btns} />
                            </div>
                          </div>
                          {/* todo: need to change logic on this */}
                          <div className={`id-details-grid ${breakpoint}`}>
                            <MNKeyValuePair
                              keyText={"ID Number"}
                              value={linkedId.cardNumber}
                            />
                            <MNKeyValuePair
                              keyText="Date Added"
                              value={dayjs(
                                linkedId?.dateCreated || ""
                              ).format(DEFAULT_DATE_FORMAT).toUpperCase()}
                            />
                            {(linkedId?.frontIdUrl ||
                              linkedId?.backIdUrl) && (
                              <div className="mn-flex column gap-8">
                                <div className="id-card-photo-display">
                                  ID Photos
                                </div>
                                <div className="mn-flex gap-8">
                                  {linkedId.frontIdUrl &&
                                    !isEmpty(linkedId.frontIdUrl) && (
                                      <MNThumbnailPhotoPreview
                                        image={linkedId.frontIdUrl || ""}
                                        title={linkedId.description}
                                        className="profile-image-thumbnails"
                                      />
                                    )}
                                  {linkedId.backIdUrl &&
                                    !isEmpty(linkedId.backIdUrl) && (
                                      <MNThumbnailPhotoPreview
                                        image={linkedId.backIdUrl || ""}
                                        title={linkedId.description}
                                        className="profile-image-thumbnails"
                                      />
                                    )}
                                </div>
                              </div>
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
              {<NoIDsIcon className="no-ids-image" />}
              <IonLabel className="no-ids-label">
                No linked IDs yet.
              </IonLabel>
              <MNButton
                className="no-ids-btn"
                fill="outline"
                color="primary"
                onClick={() => {
                  handleClickAddID({ module: "verifyid" });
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
        {!isEmpty(cards) ? (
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
    </div>
  );
};

export default OtherIds;