import "./PrincipalIds.scss";
import { FC, useMemo } from "react";
import { IonIcon, IonLabel } from "@ionic/react";
import { NoIDsIcon } from "assets";
import { addOutline } from "ionicons/icons";
import { find, isEmpty } from "lodash";
import { AxiosError } from "axios";
import { MNButton } from "components/MNButton/MNButton";
import { useBreakpoint } from "utils/global";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useAuthStore } from "../../../../stores/global/auth";
import { useIdWidgetStore } from "../IdWidget/useIdWidgetStore";
import { useMNDialogStore } from "components/MNDialog/store";
import { useMemberCardStore } from "pages/InApp/Home/EmployeeView/store";
import { iMemberLinkedId } from "types/User/users";
import { checkConsent } from "services/auth";
import { ConsentModuleType } from "types/Global/global";
import { RENDER_PAGE_IDS } from "../IdWidget/config";
import { VERIFY_IDS_CONFIG } from "types/Global/constants";
// import MNPagination from "../../../../components/MNPagination/MNPagination";
// import { useMNPagination } from "../../../../utils/hooks/useMNPagination";
import IdWidgetMultiplePolicy from "./IdWidgetMultiplePolicy/IdWidgetMultiplePolicy";
import ShareInfoConsentDialog from "../ShareInfoConsentDialog/ShareInfoConsentDialog";
import ROUTES_URL from "routes/constants/routes";
import WarningLogOut, { sessionTimeOut } from "routes/WarningLogOut";
import { CardTypes } from "components/MNStackedCard/MNStackedCard";
import { MemberDataForm } from "pages/InApp/Home/EmployeeView/MemberCard/provider";

interface PrincipalIdsProps {
  hideVerifyId?: boolean;
  viewProfile?: boolean;
  verifiedIds?: iMemberLinkedId[];
}

const PrincipalIds: FC<PrincipalIdsProps> = ({
  hideVerifyId = false,
  viewProfile = false,
  verifiedIds,
}) => {
  const { authUser } = useAuthStore();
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

  const { setRenderPage } = useIdWidgetStore();
  const { goTo } = useNavigateAnimation();
  const { showDialog } = useMNDialogStore();
  const { memberCardDetails } = useMemberCardStore();

  // useEffect(() => {
  //   if (resDigitalId?.payorId && resDigitalId.payorId.length) {
  //     handleSetTotalRows(resDigitalId.payorId.length);
  //     handleSetTotalPages(Math.ceil(resDigitalId.payorId.length / 3));
  //   }
  // }, [resDigitalId?.payorId, breakpoint]);

  //   if (renderPage !== RENDER_PAGE_IDS.dependent) return;

  // !note: FE handle this -> Ask BE to Refactor their API
  // const newPaginatedIds = useMemo(() => {
  //   return resDigitalId?.payorId && !isEmpty(resDigitalId?.payorId)
  //     ? resDigitalId?.payorId.slice((page - 1) * 3, page * 3)
  //     : [];
  // }, [page, resDigitalId?.payorId]);

  const combinedIds = useMemo(() => {
    // const transformDigitalIds = 
    //   memberCardDetails?.map((card) => ({
    //     nameOnCard: card.nameOnCard || "",
    //     accountName: "",
    //     accountNumber: "",
    //     policyNumber: card.policyNumber,
    //     type: card.type || "",
    //     cardNumber: card.cardNumber || "",
    //     id: card.id || "",
    //     dateVerified: card.dateVerified || "",
    //     dateCreated: card.dateCreated || "",
    //     frontIdUrl: "",
    //     backIdUrl: "",
    //     isVerified: true,
    //     cardLogo: card.cardLogo,
    //     cardBackground: card.cardBackground,
    //     cardWatermark: card.cardWatermark,
    //     principalName: card.principalName || "",
    //     idCardType: card.idCardType,
    //   })) || [];
        
    const transformedVerifiedIds =
      verifiedIds?.map((id) => ({
        nameOnCard: id.description || "",
        accountName: "",
        accountNumber: "",
        policyNumber: "",
        type: "OtherCard" as CardTypes,
        cardNumber: id.cardNumber || "",
        id: id.id || "",
        dateVerified: id.dateVerified || "",
        dateCreated: id.dateCreated || "",
        frontIdUrl: id.frontIdUrl || "",
        backIdUrl: id.backIdUrl || "",
        isVerified: true,
        cardLogo: "",
        cardBackground: "",
        principalName: id.principalName || "",
        idCardType: id.type || "",
      })) || [];
    
    return [...(memberCardDetails ?? []), ...transformedVerifiedIds] as MemberDataForm[];
  }, [memberCardDetails])
console.log("member cards: ", memberCardDetails);
  const isPhilHealthVerified = !isEmpty(
    find(
      combinedIds,
      (id) => id.type === VERIFY_IDS_CONFIG.philHealthId.id && id.isVerified
    )
  );

  const handleRedirect = () => {
    goTo(ROUTES_URL.memberLinkedIds.verifyAnId);
  };

  //copied from idwidget.tsx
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

  return (
    <div className={`di-slide-container ${breakpoint}`}>
      <div className={`mn-flex item-center between wrap gap-4 ${breakpoint}`}>
        {viewProfile ? (
          <IonLabel className="di-title linked">Linked IDs</IonLabel>
        ):(
          <IonLabel className="di-title">Verified IDs</IonLabel>
        )}
        {hideVerifyId ? (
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
              handleClickAddID({ module: "verifyid" });
            }}
          >
            <IonIcon src={addOutline} />
            Verify an ID
          </MNButton>
        )}
      </div>

      {!isEmpty(combinedIds) ? (
        <IdWidgetMultiplePolicy cards={combinedIds} />
      ) : (
        <div className={`no-ids ${breakpoint}`}>
          <NoIDsIcon className="no-ids-image" />
          <IonLabel className="no-ids-label">No Verified IDs yet</IonLabel>
        </div>
      )}
      {/* {!isEmpty(newPaginatedIds) ? (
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

export default PrincipalIds;
