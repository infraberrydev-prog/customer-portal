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
import {
  iMemberLinkedId,
  iPrincipalMultipleId,
} from "../../../../types/User/users";
import { getIdUrlByType } from "../../Profile/config";
import dayjs from "dayjs";
import { DEFAULT_DATE_FORMAT } from "../../../../utils/lib/validations";
import { compact, filter, find, isEmpty } from "lodash";
import { VERIFY_IDS_CONFIG } from "../../../../types/Global/constants";
import { formatPhicNumber, maskNumber } from "../../../../utils/lib/common";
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
import { MemberDataForm, useMemberData } from "pages/InApp/Home/EmployeeView/MemberCard/provider";
import { useMNPagination } from "utils/hooks/useMNPagination";
import MNPagination from "components/MNPagination/MNPagination";
// import { CardLogo } from "assets/index";
import MNViewMemberCardDetails from "components/MNStackedCard/MNViewMemberCardDetails/MNViewMemberCardDetails";
import { iMNStackedCardDetails } from "components/MNStackedCard/MNStackedCard";
import { useIdWidgetStore } from "./useIdWidgetStore";
import { RENDER_PAGE_IDS } from "./config";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import WarningLogOut, { sessionTimeOut } from "routes/WarningLogOut";

type CardTypes = "MemberCard" | "DependentCard" | "OtherCard";
interface IdWidgetProps {
  title?: string;
  idWidgetType?: "verified" | "dependent" | "other";
  memberLinkedIds?: iMemberLinkedId[];
  hideActionBtn?: boolean;
  showButtonViewIds?: boolean;
  showPagination?: boolean;
  data?: iPrincipalMultipleId[];
}
// NO LONGER IN USE ************************************************************
const IdWidget: React.FC<IdWidgetProps> = ({
  title,
  idWidgetType,
  memberLinkedIds,
  hideActionBtn,
  showButtonViewIds,
  showPagination = true,
  data: propsData,
}) => {
  const breakpoint = useBreakpoint();
  const { showDialog, hideDialog } = useMNDialogStore();
  const { goTo } = useNavigateAnimation();
  const { setMemberEditIdDetails } = useMemberEditIdStore();
  const { authUser } = useAuthStore();
  const { handleRefetchUserData } = useInitAuthUser();
  const { isOona } = useSubdomainStore();
  const isDisabled = isEmpty(
    compact(filter(memberLinkedIds, (id: iMemberLinkedId) => !id.isVerified))
  );

  const memberData = useMemberData() as MemberDataForm;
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
  const { setRenderPage } = useIdWidgetStore();

  const includeMemberCardInIds = (): iMemberLinkedId[] => {
    if (idWidgetType === "verified" && memberData?.cardNumber) {
      const memberCardAsLinkedId: iMemberLinkedId = {
        idNo: memberData.cardNumber,
        id: memberData.id,
        accountNumber: memberData.accountNumber.toString() ?? "",
        policyNumber: ((!isEmpty(memberData.policyNumber) ? `${memberData.policyNumber}` : "")),
        type: "MemberCard",
        description:
          memberData.payor && isEmpty(authUser?.employmentInformation)
            ? memberData.payor
            : memberData.employmentCompany,
        isVerified: true,
        frontIdUrl: "",
        backIdUrl: "",
        dateVerified: memberData.dateIssued,
        dateCreated: memberData.dateIssued,
      };
      return [memberCardAsLinkedId, ...(memberLinkedIds || [])];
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
      return paginatedMemberLinkedIds.map((id) => ({
        type: id.type as CardTypes,
        frontSrc: id.frontIdUrl || "",
        backSrc: id.backIdUrl || "",
      }));
    } else if (idWidgetType === "other") {
      return paginatedMemberLinkedIds
        .filter((id) => !id.isVerified)
        .map((id) => ({
          type: "OtherCard" as CardTypes,
          frontSrc: id.frontIdUrl || "",
          backSrc: id.backIdUrl || "",
        }));
    } else if (idWidgetType === "dependent") {
      return paginatedMemberLinkedIds.map((id) => ({
        type: id.type as CardTypes,
        frontSrc: id.frontIdUrl || "",
        backSrc: id.backIdUrl || "",
      }));
    }
    return [];
  }, [paginatedMemberLinkedIds, idWidgetType]);

  useEffect(() => {
    if (allLinkedIds.length) {
      handleSetTotalRows(allLinkedIds.length);
      handleSetTotalPages(Math.ceil(allLinkedIds.length / 3));
    }
  }, [allLinkedIds]);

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
      // console.log("check id consent", checkIDconsent);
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
      // console.log("error -- ", error);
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

  return (
    <div className={`id-widget ${breakpoint}`}>
      <div className="mn-flex column gap-8 mn-card card-padding-24">
        <div className="mn-flex column gap-16">
          <div className="header-container">
            <div className={`header-container-row ${breakpoint}`}>
              {" "}
              {/* Tab Title */}
              <div className="profile-details-subtitle">
                {idWidgetType === "verified" && isEmpty(title)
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
              {idWidgetType === "verified" && !hideActionBtn && (
                <MNButton
                  className={`add-ids-btn verified ${
                    isPhilHealthVerified ? "disabled" : ""
                  }`}
                  fill={isPhilHealthVerified ? "default" : "outline"}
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
              {showButtonViewIds && (
                <MNButton
                  className="add-ids-btn"
                  fill="outline"
                  color="primary"
                  onClick={() => {
                    setRenderPage(RENDER_PAGE_IDS.verified);
                    goTo(ROUTES_URL.memberLinkedIds.index);
                  }}
                >
                  View Your Linked IDs
                </MNButton>
              )}
            </div>
          </div>

          {propsData && propsData.length > 0 ? (
            propsData.map((linkedId, index) => {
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
              // console.log(linkedId, "--linkedID");
              return (
                <div
                  className={`ids-container ${breakpoint}`}
                  key={`${linkedId.idNo}_${index}`}
                >
                  <div className="mn-flex row gap-16">
                    <div
                      className="id-photo"
                      onClick={() => {
                        // console.log(paginatedMemberLinkedIds);
                        showDialog({
                          dialogComponent: (
                            <MNViewMemberCardDetails
                              cards={cards}
                              memberDataArray={[memberData]}
                              initialIndex={index + 1}
                            />
                          ),
                          hideCloseBtn: true,
                        });
                      }}
                    >
                      {" "}
                      {/* ID Photo Front */}
                      <div className="id-photo-container">
                        {idWidgetType === "verified" &&
                        linkedId.type === "MemberCard" ? (
                          // <MemberCard data={card} mode="widget" />
                          <MemberCard
                            data={{
                              firstName: linkedId?.firstName,
                              lastName: linkedId?.lastName,
                              middleName: linkedId?.middleName,
                              cardNumber: linkedId?.idNo,
                              // principalName: linkedId?.principalName,
                              principalName: "",
                              policyNumber: linkedId?.policyNumber,
                              accountType: "Principal",
                              cardLogo: authUser?.account.logoUrl ?? "",
                              watermarkLogoUrl:
                                authUser?.account.watermarkLogoUrl ?? "",
                              employmentCompany:
                                linkedId && linkedId?.accountName
                                  ? linkedId?.accountName
                                  : authUser &&
                                    authUser?.account &&
                                    authUser?.account.name
                                  ? authUser?.account.name
                                  : "",
                            }}
                            mode="widget"
                          />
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
                                  <div className="id-type-label">
                                    {/* Added this to fix "PhilHealth ID" due to linkedId.description being only "PhilHealth"*/}{" "}
                                    {linkedId.description === "PhilHealth"
                                      ? `${linkedId.description} ID`
                                      : linkedId.description}{" "}
                                  </div>
                                  <div className="mn-flex gap-8">
                                    {linkedId.description === "PhilHealth" &&
                                      mapLogo && (
                                        <IonImg
                                          className="mm-view-img"
                                          src={mapLogo}
                                        />
                                      )}
                                    {/* {idWidgetType === "verified" &&
                                    linkedId.idNo === memberData.cardNumber &&
                                    linkedId.type === "MemberCard" ? (
                                      // <CardLogo />
                                      <></>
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
                                    )} */}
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
                          </div>
                          {/* todo: need to change logic on this */}
                          {idWidgetType === "verified" ||
                          idWidgetType === "dependent" ? (
                            <div className={`id-details-grid ${breakpoint}`}>
                              {linkedId.accountNumber &&
                                !isEmpty(linkedId.accountNumber) && (
                                  <MNKeyValuePair
                                    keyText={
                                      isOona
                                        ? "Policy Number"
                                        : "Account Number"
                                    }
                                    value={
                                      isOona
                                        ? !isEmpty(linkedId.policyNumber)
                                          ? linkedId.policyNumber
                                          : "-"
                                        : !isEmpty(linkedId.accountNumber)
                                        ? maskNumber(linkedId.accountNumber)
                                        : "-"
                                    }
                                  />
                                )}
                              <MNKeyValuePair
                                keyText={"Card Number"}
                                value={maskNumber(memberData.showID)}
                              />
                              <MNKeyValuePair
                                keyText="Date Verified"
                                value={
                                  dayjs(linkedId.dateVerified).isValid()
                                    ? dayjs(linkedId.dateVerified).format(
                                        DEFAULT_DATE_FORMAT
                                      )
                                    : "-"
                                }
                              />
                            </div>
                          ) : (
                            <div className={`id-details-grid ${breakpoint}`}>
                              <MNKeyValuePair
                                keyText={
                                  linkedId.type ===
                                  VERIFY_IDS_CONFIG.philHealthId.id
                                    ? "Card Number"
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
                                  value={
                                    dayjs(linkedId.dateVerified).isValid()
                                      ? dayjs(linkedId.dateVerified).format(
                                          DEFAULT_DATE_FORMAT
                                        )
                                      : "-"
                                  }
                                />
                              )}

                              {!linkedId.isVerified && (
                                <MNKeyValuePair
                                  keyText="Date Added"
                                  value={dayjs(
                                    linkedId?.dateCreated || ""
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
        {!isEmpty(allLinkedIds) && showPagination ? (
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
