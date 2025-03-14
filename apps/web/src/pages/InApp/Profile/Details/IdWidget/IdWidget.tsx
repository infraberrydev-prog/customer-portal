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
import { useMNDialogStore } from "../../../../../components/MNDialog/store";
import ShareInfoConsentDialog from "../../../MemberManagement/ShareInfoConsentDialog/ShareInfoConsentDialog";
import ROUTES_URL from "../../../../../routes/constants/routes";
import { isEmpty } from "lodash";

const IdWidget = () => {
  const breakpoint = useBreakpoint();
  const { authUser } = useAuthStore();

  const linkedIDs = authUser?.linkedIds || [];

  const { showDialog } = useMNDialogStore();
  const { goTo } = useNavigateAnimation();

  const handleClickAddID = () => {
    showDialog({
      dialogComponent: (
        <ShareInfoConsentDialog
          onClickAgreeRoute={() => {
            goTo(ROUTES_URL.memberLinkedIds.linkAnId);
          }}
        />
      ),
      hideCloseBtn: true,
    });
  };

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
            children={
              <>
                <IonIcon src={addOutline} />
                Link an ID
              </>
            }
          />
        </div>
        {!isEmpty(linkedIDs) ? (
          linkedIDs.map((linkedId, index) => {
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
                  <MNKeyValuePair keyText="ID Number" value={linkedId.idNo} />
                  {linkedId.isVerified && (
                    <MNKeyValuePair
                      keyText="Date Verified"
                      value={linkedId?.dateVerified || ""}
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
            {<NoIDsIcon className="no-ids-image" />}
            <IonLabel className="no-ids-label">No linked IDs yet.</IonLabel>

            <MNButton
              className="no-ids-btn"
              fill="outline"
              color="primary"
              onClick={handleClickAddID}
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
    </div>
  );
};

export default IdWidget;
