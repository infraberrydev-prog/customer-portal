import { memo } from "react";
import "./IdWidget.scss";
import { IonIcon, IonImg, IonLabel } from "@ionic/react";
import { NoIDsIcon, VerifiedIcon } from "assets/index";
import MNThumbnailPhotoPreview from "components/MNThumbnailPhotoPreview/MNThumbnailPhotoPreview";
import { useBreakpoint } from "utils/global";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { MNButton } from "components/MNButton/MNButton";
import { addOutline } from "ionicons/icons";
import ShareInfoConsentDialog from "pages/InApp/MemberManagement/ShareInfoConsentDialog/ShareInfoConsentDialog";
import { useMNDialogStore } from "components/MNDialog/store";
import ROUTES_URL from "routes/constants/routes";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { iMemberLinkedId } from "../../../../types/User/users";
import { getIdUrlByType } from "../../Profile/config";
import dayjs from "dayjs";
import { DEFAULT_DATE_FORMAT } from "../../../../utils/lib/validations";
import { compact, filter, isEmpty } from "lodash";
import { VERIFY_IDS_CONFIG } from "../../../../types/Global/constants";
import { formatPhicNumber } from "../../../../utils/lib/common";
import MNActionCell from "components/Table/MNActionCell/MNActionCell";
import { memberDeleteLinkedId } from "services/memberManagement";
import { useAuthStore } from "stores/global/auth";
import { useInitAuthUser } from "utils/hooks/useInitAuthUser";
import { useMemberEditIdStore } from "../EditAnId/store";
import DeleteIdConfirmation from "../DeleteIdConfirmation/DeleteIdConfirmation";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { checkConsent } from "services/auth";
import { AxiosError } from "axios";
import { ConsentModuleType } from "../../../../types/Global/global";

interface IdWidgetProps {
  title?: string;
  idWidgetType?: "verified" | "other";
  memberLinkedIds?: iMemberLinkedId[];
}

const IdWidget: React.FC<IdWidgetProps> = ({
  title,
  idWidgetType,
  memberLinkedIds,
}) => {
  const breakpoint = useBreakpoint();
  const { showDialog, hideDialog } = useMNDialogStore();
  const { goTo } = useNavigateAnimation();
  const { setMemberEditIdDetails } = useMemberEditIdStore();
  const { authUser } = useAuthStore();
  const { handleRefetchUserData } = useInitAuthUser();
  const isDisabled = isEmpty(
    compact(filter(memberLinkedIds, (id: iMemberLinkedId) => !id.isVerified))
  );

  //console.log("authUser: ", authUser);

  const handleRedirect = () => {
    return idWidgetType === "verified"
      ? goTo(ROUTES_URL.memberLinkedIds.verifyAnId)
      : idWidgetType === "other"
      ? goTo(ROUTES_URL.memberLinkedIds.linkAnId)
      : goTo(ROUTES_URL.memberLinkedIds.index);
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
      console.log("check id consent", checkIDconsent);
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
    }
  };

  const removeSelectedFile = async (linkedId: iMemberLinkedId) => {
    const response = await memberDeleteLinkedId({
      memberExternalID: authUser?.profile.id ?? "",
      idNumber: linkedId.idNo,
      idType: linkedId.type,
    });
    if (response.status.success) {
      showToast("success", {
        message: "Successfully deleted a Linked ID!",
      });
      handleRefetchUserData();
    }
    hideDialog();
  };

  return (
    <div className={`mn-flex column gap-8 mn-card card-padding-24`}>
      <div className="mn-flex column gap-16">
        <div className={`header-container ${breakpoint}`}>
          <div className="profile-details-subtitle">
            {idWidgetType === "verified"
              ? "Verified IDs"
              : idWidgetType === "other"
              ? "Other IDs"
              : title}
          </div>
          {memberLinkedIds && memberLinkedIds.length > 0 && (
            <MNButton
              className="add-ids-btn"
              fill="outline"
              color="primary"
              disabled={isDisabled}
              onClick={() => {
                handleClickAddID({ module: "linkanid" });
              }}
            >
              <>
                <IonIcon src={addOutline} />
                {idWidgetType === "verified"
                  ? "Verify an ID"
                  : idWidgetType === "other"
                  ? "Link an ID"
                  : "Add an ID"}
              </>
            </MNButton>
          )}
        </div>
        {/* ID Cards */}
        {memberLinkedIds && memberLinkedIds.length > 0 ? (
          memberLinkedIds.map((linkedId, index) => {
            const mapLogo = getIdUrlByType(linkedId.type);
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
                className="mn-card card-padding-16 mn-flex column gap-16"
                key={`${linkedId.idNo}_${index}_${linkedId.type}`}
              >
                <div className={`id-logo-verified-container ${breakpoint}`}>
                  <div className="mn-flex between id-header-container">
                    <div className="mn-flex gap-16">
                      <div className="id-type-label">
                        {linkedId.description}
                      </div>
                      {(mapLogo || linkedId.isVerified) && (
                        <>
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
                        </>
                      )}
                    </div>
                    {idWidgetType === "other" && (
                      <MNActionCell btnActionItems={btns} />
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
          // NO IDs Handler
          <div className={`no-ids ${breakpoint}`}>
            {<NoIDsIcon className="no-ids-image" />}
            <IonLabel className="no-ids-label">
              {idWidgetType === "verified"
                ? "No verified IDs yet."
                : idWidgetType === "other"
                ? "No linked IDs yet."
                : "No IDs yet."}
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
                  {idWidgetType === "verified"
                    ? "Verify an ID"
                    : idWidgetType === "other"
                    ? "Link an ID"
                    : "Add an ID"}
                </>
              }
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default memo(IdWidget);
