import "./IdWidget.scss";
import { IonIcon, IonImg, IonLabel } from "@ionic/react";
import { NoIDsIcon, VerifiedIcon } from "assets/index";
import { useBreakpoint } from "../../../../../utils/global";
import { MNKeyValuePair } from "../../../../../components/MNKeyValuePair/MNKeyValuePair";
import MNThumbnailPhotoPreview from "components/MNThumbnailPhotoPreview/MNThumbnailPhotoPreview";
import { getIdUrlByType } from "../../config";
import { useAuthStore } from "stores/global/auth";
import { MNButton } from "../../../../../components/MNButton/MNButton";
import { addOutline } from "ionicons/icons";
import { useNavigateAnimation } from "../../../../../utils/hooks/useNavigateAnimation";
// import { useMNDialogStore } from "../../../../../components/MNDialog/store";
// import ShareInfoConsentDialog from "../../../MemberManagement/ShareInfoConsentDialog/ShareInfoConsentDialog";
import ROUTES_URL from "../../../../../routes/constants/routes";
import { compact, concat, filter, isEmpty } from "lodash";
import { VERIFY_IDS_CONFIG } from "../../../../../types/Global/constants";
import { formatPhicNumber } from "../../../../../utils/lib/common";
import dayjs from "dayjs";
import { DEFAULT_DATE_FORMAT } from "../../../../../utils/lib/validations";
import { iMemberLinkedId } from "../../../../../types/User/users";
import { useMNPagination } from "utils/hooks/useMNPagination";
import MNPagination from "components/MNPagination/MNPagination";
import { useEffect, useMemo } from "react";

const IdWidget = () => {
  const breakpoint = useBreakpoint();
  const { authUser } = useAuthStore();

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

  const linkedIDs =
    compact(
      concat(
        filter(
          authUser?.verifyIds,
          (verifyID: iMemberLinkedId) => verifyID.isVerified
        ),
        authUser?.linkedIds
      )
    ) || [];

  useEffect(() => {
    if (linkedIDs.length >= 1) {
      handleSetTotalRows(linkedIDs.length);
      handleSetTotalPages(Math.ceil(linkedIDs.length / 3));
    }
  }, [linkedIDs, handleSetTotalRows, handleSetTotalPages]);

  const paginatedLinkedIDs = useMemo(() => {
    return linkedIDs.slice((page - 1) * 3, (page * 3));
  }, [page, linkedIDs]);

  // const { showDialog } = useMNDialogStore();
  const { goTo } = useNavigateAnimation();

  const handleClickAddID = () => {
    goTo(ROUTES_URL.memberLinkedIds.index);
    // showDialog({
    //   dialogComponent: (
    //     <ShareInfoConsentDialog
    //       onClickAgreeRoute={() => {
    //         goTo(ROUTES_URL.memberLinkedIds.index);
    //       }}
    //     />
    //   ),
    //   hideCloseBtn: true,
    // });
  };

  const renderIdView = useMemo(() => {
    return paginatedLinkedIDs.length > 0 ? (
      paginatedLinkedIDs.map((linkedId, index) => {
        const mapLogo = getIdUrlByType(linkedId.type);
        return (
          <div
            className="mn-card card-padding-16 mn-flex column gap-16"
            key={`${linkedId.idNo}_${index}_${linkedId.type}`}
          >
            <div className={`id-logo-verified-container ${breakpoint}`}>
              <div className="id-type-label">{linkedId.description}</div>
              <div className="mn-flex gap-8">
                {mapLogo && (
                  <IonImg className="mm-view-img" src={mapLogo} />
                )}
                {linkedId.isVerified && (
                  <div className="id-verified-cntnr">
                    Verified
                    <VerifiedIcon className="verified-icon" />
                  </div>
                )}
              </div>
            </div>
            <div className="mn-flex wrap gap-8">
              <MNKeyValuePair
                keyText={
                  linkedId.type === VERIFY_IDS_CONFIG.philHealthId.id
                    ? "Philhealth Number"
                    : "ID Number"
                }
                value={
                  linkedId.type === VERIFY_IDS_CONFIG.philHealthId.id
                    ? formatPhicNumber(linkedId.idNo)
                    : linkedId.idNo
                }
              />
              <MNKeyValuePair
                keyText="Date Added"
                value={dayjs(linkedId?.dateCreated || "").format(
                  DEFAULT_DATE_FORMAT
                )}
              />
              {linkedId.isVerified && (
                <MNKeyValuePair
                  keyText="Date Verified"
                  value={dayjs(linkedId?.dateVerified || "").format(
                    DEFAULT_DATE_FORMAT
                  )}
                />
              )}
            </div>
            {(linkedId?.frontIdUrl || linkedId?.backIdUrl) && (
              <div className="mn-flex wrap gap-8">
                <div className="mn-flex column gap-8">
                  <div className="profile-details-subtitle">ID Photos</div>
                  <div className="mn-flex gap-8">
                    {linkedId.frontIdUrl &&
                      !isEmpty(linkedId.frontIdUrl) && (
                        <MNThumbnailPhotoPreview
                          image={linkedId.frontIdUrl || ""}
                          title={linkedId.description}
                          className="profile-image-thumbnails"
                        />
                      )}
                    {linkedId.backIdUrl && !isEmpty(linkedId.backIdUrl) && (
                      <MNThumbnailPhotoPreview
                        image={linkedId.backIdUrl || ""}
                        title={linkedId.description}
                        className="profile-image-thumbnails"
                      />
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })
    ) : (
      <div className={`no-ids ${breakpoint}`}>
        <NoIDsIcon className="no-ids-image" />
        <IonLabel className="no-ids-label">No linked IDs yet.</IonLabel>
      </div>
    );
  }, [paginatedLinkedIDs, breakpoint]);

  return (
    <div className={`mn-flex column gap-8 mn-card card-padding-24`}>
      <div className="mn-flex column gap-16">
        <div className="id-title-btn-cntnr">
          <div className="profile-details-subtitle">Linked IDs</div>
          <MNButton
            className="add-new-id-btn"
            fill="outline"
            color="primary"
            onClick={handleClickAddID}
          >
            <IonIcon src={addOutline} />
            View Your Linked IDs
          </MNButton>
        </div>
        {renderIdView}
        {!isEmpty(linkedIDs) ? 
          <MNPagination
            totalRows={totalRows}
            currentPage={page ?? 1}
            totalPages={totalPages || 1}
            onNextPage={handleNextPage}
            onPrevPage={handlePrevPage}
            onPageClick={handPageClick}
            displayPerPage={3}
          /> : <></>
        }
      </div>
    </div>
  );
};

export default IdWidget;
