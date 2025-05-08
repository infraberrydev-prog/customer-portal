import "./IdWidget.scss";
import { memo, useMemo, useEffect } from "react";
import { IonIcon, IonImg, IonLabel } from "@ionic/react";
import { NoIDsIcon, VerifiedIcon } from "assets/index";
import MNThumbnailPhotoPreview from "components/MNThumbnailPhotoPreview/MNThumbnailPhotoPreview";
import { useBreakpoint } from "utils/global";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { MNButton } from "components/MNButton/MNButton";
import { addOutline } from "ionicons/icons";
import { useMNDialogStore } from "components/MNDialog/store";
import ROUTES_URL from "routes/constants/routes";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { iMemberLinkedId } from "../../../../types/User/users";
import { getIdUrlByType } from "../../Profile/config";
import dayjs from "dayjs";
import { DEFAULT_DATE_FORMAT } from "../../../../utils/lib/validations";
import { compact, filter, find, isEmpty } from "lodash";
import { VERIFY_IDS_CONFIG } from "../../../../types/Global/constants";
import {
  copyToClipboard,
  formatPhicNumber,
} from "../../../../utils/lib/common";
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
import ShareInfoConsentDialog from "../ShareInfoConsentDialog/ShareInfoConsentDialog";
import MemberCard from "pages/InApp/Home/EmployeeView/MemberCard/MemberCard";
import {
  useMemberData,
  useDependentData,
} from "pages/InApp/Home/EmployeeView/MemberCard/provider";
import { useMNPagination } from "utils/hooks/useMNPagination";
import MNPagination from "components/MNPagination/MNPagination";
import { CardLogo } from "assets/index";
import MNViewMemberCardDetails from "components/MNStackedCard/MNViewMemberCardDetails/MNViewMemberCardDetails";
import { getMemberDependents } from "services/kpp/members";
import { useMutation, useQuery } from "@tanstack/react-query";
import { iMNStackedCardDetails } from "components/MNStackedCard/MNStackedCard";
import { dependentIdGenerateToken } from "services/dependentId";

type CardTypes = "MemberCard" | "DependentCard" | "OtherCard";
interface IdWidgetProps {
  title?: string;
  idWidgetType?: "verified" | "dependent" | "other";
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

  const memberData = useMemberData();
  const dependentData = useDependentData();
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

  const { data: dependentDataResp } = useQuery({
    queryKey: ["GET_MEMBER_DEPENDENTS", authUser?.profile?.id],
    enabled: !!authUser?.profile?.id && idWidgetType === "dependent",
    queryFn: async () => {
      const response = await getMemberDependents({
        principalExternalId: authUser?.profile?.id ?? "",
        pageNumber: 1,
        displayPerPage: 10,
      });
      return response?.data?.linkedIds ?? [];
    },
    retry: 1,
  });
  const dependentLinkedIds = useMemo(
    () => dependentDataResp || [],
    [dependentDataResp]
  );

  const includeMemberCardInIds = (): iMemberLinkedId[] => {
    if (idWidgetType === "verified" && memberData?.cardNumber) {
      const memberCardAsLinkedId: iMemberLinkedId = {
        idNo: memberData.cardNumber,
        accountNumber: memberData.employeeNumber,
        type: "MemberCard",
        description: memberData.employmentCompany,
        isVerified: true,
        frontIdUrl: "",
        backIdUrl: "",
        dateVerified: memberData.dateIssued,
        dateCreated: memberData.dateIssued,
      };
      return [memberCardAsLinkedId, ...(memberLinkedIds || [])];
    }
    if (idWidgetType === "dependent") {
      const dependentCardAsLinkedId: iMemberLinkedId[] = dependentLinkedIds.map(
        (id: iMemberLinkedId) => ({
          idNo: id.idNo,
          accountNumber: id.accountNumber,
          type: "DependentCard",
          description: "FX Manufacturing",
          isVerified: true,
          frontIdUrl: "",
          backIdUrl: "",
          dateVerified: id.dateVerified || "",
          dateCreated: id.dateVerified || "",
          externalId: id.externalId || "",
        })
      );
      return [...dependentCardAsLinkedId, ...(memberLinkedIds || [])];
    }
    return memberLinkedIds || [];
  };

  const allLinkedIds = useMemo(
    () => includeMemberCardInIds(),
    [memberLinkedIds, memberData, idWidgetType]
  );

  const paginatedMemberLinkedIds = useMemo(() => {
    return allLinkedIds.slice((page - 1) * 3, page * 3);
  }, [page, allLinkedIds]);

  const cards: iMNStackedCardDetails[] = useMemo(() => {
    if (idWidgetType === "verified") {
      return allLinkedIds.map((id) => ({
        type: id.type as CardTypes,
        frontSrc: id.frontIdUrl || "",
        backSrc: id.backIdUrl || "",
      }));
    } else if (idWidgetType === "other") {
      return allLinkedIds
        .filter((id) => !id.isVerified)
        .map((id) => ({
          type: "OtherCard" as CardTypes,
          frontSrc: id.frontIdUrl || "",
          backSrc: id.backIdUrl || "",
        }));
    } else if (idWidgetType === "dependent") {
      return allLinkedIds.map((id) => ({
        type: id.type as CardTypes,
        frontSrc: id.frontIdUrl || "",
        backSrc: id.backIdUrl || "",
      }));
    }
    return [];
  }, [allLinkedIds, idWidgetType]);

  useEffect(() => {
    if (allLinkedIds.length) {
      handleSetTotalRows(allLinkedIds.length);
      handleSetTotalPages(Math.ceil(allLinkedIds.length / 3));
    }
  }, [allLinkedIds]);

  const maskNumber = (text?: string) => {
    return text?.replace(
      /(\d{4})[- ]?(\d{4})[- ]?(\d{4})[- ]?/,
      "**** **** **** "
    );
  };

  const isPhilHealthVerified = !isEmpty(
    find(
      memberLinkedIds,
      (id) => id.type === VERIFY_IDS_CONFIG.philHealthId.id && id.isVerified
    )
  );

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

  const copyGeneratedURL = useMutation({
    mutationFn: (externalId: string) =>
      dependentIdGenerateToken({ dependentExternalId: externalId }),
    onSuccess: (generatedTokenData, externalId) => {
      const baseUrl = import.meta.env.VITE_APP_URL;
      const url = `${baseUrl}${ROUTES_URL.idFullDetails
        .replace(/^\//, "")
        .replace(":dependentToken", generatedTokenData.dependent_token)
        .replace(":dependentExternalId", externalId)}`;

      copyToClipboard(url);
      showToast("success", { message: "Digital ID Link Copied" });
      console.log("Dependent Digital ID URL copied:", url);
    },
    onError: (err) => {
      console.error("Failed to generate token:", err);
      showToast("error", { message: "Unable to copy link, please try again" });
    },
  });

  return (
    <div className={`id-widget ${breakpoint}`}>
      <div className="mn-flex column gap-8 mn-card card-padding-24">
        <div className="mn-flex column gap-16">
          <div className="header-container">
            <div className={`header-container-row ${breakpoint}`}>
              {" "}
              {/* Tab Title */}
              <div className="profile-details-subtitle">
                {idWidgetType === "verified"
                  ? "Verified IDs"
                  : idWidgetType === "dependent"
                  ? "Dependent IDs"
                  : idWidgetType === "other"
                  ? "Other IDs"
                  : title}
              </div>
              {allLinkedIds &&
                allLinkedIds.length > 0 &&
                idWidgetType === "other" && (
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
                    {/* Verify/Add/Link an Id button */}
                    <>
                      <IonIcon src={addOutline} />
                      {idWidgetType === "other" ? "Link an ID" : "Add an ID"}
                    </>
                  </MNButton>
                )}
              {idWidgetType === "verified" && (
                <MNButton
                  className="add-ids-btn"
                  fill="outline"
                  disabled={isPhilHealthVerified}
                  color="primary"
                  onClick={() => {
                    handleClickAddID({ module: "verifyid" });
                  }}
                >
                  <IonIcon src={addOutline} />
                  Verify an ID
                </MNButton>
              )}
            </div>
          </div>

          {paginatedMemberLinkedIds && paginatedMemberLinkedIds.length > 0 ? (
            paginatedMemberLinkedIds.map((linkedId, index) => {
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
              const dependentbtns = [
                {
                  label: "Copy Digital ID Link",
                  onClickFn: () => {
                    if (linkedId?.externalId) {
                      copyGeneratedURL.mutate(linkedId.externalId);
                    } else {
                      console.warn("No external ID found");
                    }
                  },
                },
              ];

              return (
                <div
                  className={`ids-container ${breakpoint}`}
                  key={`${linkedId.idNo}_${index}`}
                >
                  <div className="mn-flex row gap-16">
                    <div
                      className="id-photo"
                      onClick={() => {
                        const displayData =
                          idWidgetType === "verified"
                            ? memberData
                            : dependentData;
                        showDialog({
                          dialogComponent: (
                            <MNViewMemberCardDetails
                              cards={cards}
                              data={displayData}
                            />
                          ),
                          hideCloseBtn: true,
                        });
                      }}
                    >
                      {" "}
                      {/* ID Photo Front */}
                      <div className="id-photo-container">
                        {(idWidgetType === "verified" &&
                          linkedId.type === "MemberCard") ||
                        idWidgetType === "dependent" ? (
                          idWidgetType === "verified" ? (
                            <MemberCard data={memberData} mode="widget" />
                          ) : (
                            <MemberCard data={dependentData} mode="widget" />
                          )
                        ) : (
                          <>
                            {linkedId.frontIdUrl &&
                              !isEmpty(linkedId.frontIdUrl) && (
                                <IonImg
                                  className="mm-id"
                                  src={linkedId.frontIdUrl || ""}
                                />
                              )}
                          </>
                        )}
                      </div>
                    </div>
                    <div className="mn-card card-padding-16 mn-flex column gap-16">
                      <div
                        className={`id-logo-verified-container ${breakpoint}`}
                      >
                        <div className="id-contents">
                          {" "}
                          {/* ID Contents, i.e Company Name, Logo, Verification Status, Card Number, etc. */}
                          <div className="mn-flex row gap-16">
                            {(mapLogo || linkedId.isVerified) &&
                              idWidgetType === "verified" && (
                                <div className="id-card-verified">
                                  <div className="id-type-label mn-ellipsis">
                                    {" "}
                                    {linkedId.description}{" "}
                                  </div>
                                  <div className="mn-flex gap-8">
                                    {idWidgetType === "verified" &&
                                    linkedId.idNo === memberData.cardNumber &&
                                    linkedId.type === "MemberCard" ? (
                                      <CardLogo />
                                    ) : mapLogo ? (
                                      <IonImg
                                        className="mm-view-img"
                                        src={mapLogo}
                                      />
                                    ) : (
                                      <IonImg
                                        className="mm-view-img"
                                        src={linkedId.type}
                                      />
                                    )}
                                    {linkedId.isVerified && (
                                      <div className="id-verified-cntnr">
                                        Verified
                                        <VerifiedIcon className="verified-icon" />
                                      </div>
                                    )}
                                  </div>
                                </div>
                              )}
                            {/* Edit/Delete kebab button for Other ID */}
                            {idWidgetType === "other" && (
                              <div className="id-card-linked">
                                <div className="id-type-label">
                                  {" "}
                                  {linkedId.description}{" "}
                                </div>
                                <MNActionCell btnActionItems={btns} />
                              </div>
                            )}
                            {/* Copy ID Link kebab button for Dependent ID */}
                            {idWidgetType === "dependent" && (
                              <div className="id-card-linked">
                                <div className="mn-flex wrap gap-8">
                                  <div className="id-type-label">
                                    {" "}
                                    {linkedId.description}{" "}
                                  </div>
                                  <div className="mn-flex gap-8">
                                    {linkedId.type === "DependentCard" ? (
                                      <CardLogo />
                                    ) : mapLogo ? (
                                      <IonImg
                                        className="mm-view-img"
                                        src={mapLogo}
                                      />
                                    ) : (
                                      <IonImg
                                        className="mm-view-img"
                                        src={linkedId.type}
                                      />
                                    )}
                                    {linkedId.isVerified && (
                                      <div className="id-verified-cntnr">
                                        Verified
                                        <VerifiedIcon className="verified-icon" />
                                      </div>
                                    )}
                                  </div>
                                </div>
                                <MNActionCell btnActionItems={dependentbtns} />
                              </div>
                            )}
                          </div>
                          {(idWidgetType === "verified" &&
                            linkedId.idNo === memberData.cardNumber) ||
                          idWidgetType === "dependent" ? (
                            <div className={`mn-flex row ${breakpoint}`}>
                              <MNKeyValuePair
                                keyText={"Account Number"}
                                value={linkedId.accountNumber}
                              />
                              <MNKeyValuePair
                                keyText={"Card Number"}
                                value={maskNumber(linkedId.idNo)}
                              />
                              <MNKeyValuePair
                                keyText="Date Verified"
                                value={dayjs(
                                  linkedId.dateVerified || ""
                                ).format(DEFAULT_DATE_FORMAT)}
                              />
                            </div>
                          ) : (
                            <div
                              className={`mn-flex column wrap ${breakpoint}`}
                            >
                              <MNKeyValuePair
                                keyText={
                                  linkedId.type ===
                                  VERIFY_IDS_CONFIG.philHealthId.id
                                    ? "Philhealth Number"
                                    : "ID Number"
                                }
                                value={
                                  linkedId.type ===
                                  VERIFY_IDS_CONFIG.philHealthId.id
                                    ? formatPhicNumber(linkedId.idNo)
                                    : linkedId.idNo
                                }
                              />
                              {linkedId.isVerified && (
                                <MNKeyValuePair
                                  keyText="Date Verified"
                                  value={dayjs(
                                    linkedId?.dateVerified || ""
                                  ).format(DEFAULT_DATE_FORMAT)}
                                />
                              )}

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
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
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
                  : idWidgetType === "dependent"
                  ? "No Linked Dependents ID"
                  : "No IDs yet."}
              </IonLabel>

              {(idWidgetType === "verified" || idWidgetType === "other") && (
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
              )}
            </div>
          )}
        </div>
        {!isEmpty(allLinkedIds) ? (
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
        )}
      </div>
    </div>
  );
};

export default memo(IdWidget);
