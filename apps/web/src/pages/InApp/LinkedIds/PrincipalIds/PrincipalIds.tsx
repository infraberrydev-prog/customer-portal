import { IonIcon, IonLabel, IonSpinner } from "@ionic/react";
import "./PrincipalIds.scss";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../../../../stores/global/auth";
import { useIdWidgetStore } from "../IdWidget/useIdWidgetStore";
import { RENDER_PAGE_IDS } from "../IdWidget/config";
import { find, isEmpty } from "lodash";
// import MNPagination from "../../../../components/MNPagination/MNPagination";
// import { useMNPagination } from "../../../../utils/hooks/useMNPagination";
import { FC, useMemo } from "react";
import { NoIDsIcon } from "../../../../assets";
import { useBreakpoint } from "../../../../utils/global";
import {
  iMemberLinkedId,
  iPrincipalMultipleId,
} from "../../../../types/User/users";
import IdWidgetMultiplePolicy from "./IdWidgetMultiplePolicy/IdWidgetMultiplePolicy";
import { MNButton } from "components/MNButton/MNButton";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";
import { checkConsent, getDigitalId } from "services/auth";
import { addOutline } from "ionicons/icons";
import { VERIFY_IDS_CONFIG } from "types/Global/constants";
import { ConsentModuleType } from "types/Global/global";
import ShareInfoConsentDialog from "../ShareInfoConsentDialog/ShareInfoConsentDialog";
import { AxiosError } from "axios";
import { useMNDialogStore } from "components/MNDialog/store";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";
import WarningLogOut, { sessionTimeOut } from "routes/WarningLogOut";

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
  const { authUser, setAuthMultiplePolicy, isPayor } = useAuthStore();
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

  const {
    isError,
    error,
    data: resDigitalId,
    isLoading,
    // isFetching: fetchingUserProfile,
    // refetch: refetchUserProfile,
  } = useQuery({
    queryKey: ["GET_USER_ID"],
    queryFn: async () => {
      const authExternalId =
        authUser && !isEmpty(authUser) ? authUser.profile.id : "";
      if (!authExternalId) return null;
      const resp = await getDigitalId({ externalId: authExternalId });
      if (resp && resDigitalId) {
        setAuthMultiplePolicy([{ ...resDigitalId }]);
      }
      return resp.data;
    },
    refetchOnWindowFocus: false,
    retry: 1,
  });

  useMNDisplayError({
    isError,
    error,
  });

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

  const newPaginatedIds = useMemo(() => {
    if (!resDigitalId?.payorId || isEmpty(resDigitalId?.payorId)) {
      return [];
    }

    // const paginatedPayorIds = resDigitalId.payorId.slice(
    //   (page - 1) * 3,
    //   page * 3
    // );

    // Transform iPayorIdInfo[] to iPrincipalMultipleId[]
    const transformedDataForPayorId: iPrincipalMultipleId[] =
      resDigitalId.payorId.map((payorInfo) => ({
        nameOnCard: payorInfo.memberInfo.nameOnCard,
        accountName: "",
        // accountNumber: payorInfo.accountNumber || "",
        accountNumber: "",
        policyNumber: payorInfo.benefitsInformation?.policyNo || "",
        type: payorInfo.type || "",
        description: "",
        idNo: payorInfo.cardNumber || "",
        id: payorInfo.memberInfo.externalId || "",
        dateVerified: payorInfo.dateIssued || "",
        // dateCreated: payorInfo.dateCreated || "",
        dateCreated: "",
        //frontIdUrl: payorInfo.frontIdUrl || "",
        frontIdUrl: "",
        // backIdUrl: payorInfo.backIdUrl || "",
        backIdUrl: "",
        isVerified: true,
        cardLogo: payorInfo.cardLogo || "",
        cardBackground: payorInfo.cardBackground || "",
        idCardType: payorInfo.type,
        principalName: payorInfo.benefitsInformation?.principalName || "",
      }));

    return transformedDataForPayorId;
  }, [resDigitalId?.payorId]);

  const transformedDataForMediflexId: iPrincipalMultipleId[] = useMemo(() => {
    if (!resDigitalId?.mediflexId) {
      return [];
    }

    // Check if mediflexId is an array, if not wrap it in an array
    // const mediflexArray = Array.isArray(resDigitalId.mediflexId)
    //   ? resDigitalId.mediflexId
    //   : [resDigitalId.mediflexId];

    const mediflexArray = [resDigitalId.mediflexId];

    return mediflexArray.map((mediflexInfo) => ({
      nameOnCard: mediflexInfo.personalInfo.nameOnCard,
      accountName: "",
      // accountNumber: payorInfo.accountNumber || "",
      accountNumber: mediflexInfo.cardNumber,
      policyNumber: "",
      type: "",
      description: "",
      idNo: mediflexInfo.cardNumber || "",
      id: mediflexInfo.personalInfo.externalId || "",
      dateVerified: mediflexInfo.dateIssued || "",
      // dateCreated: payorInfo.dateCreated || "",
      dateCreated: "",
      //frontIdUrl: payorInfo.frontIdUrl || "",
      frontIdUrl: "",
      // backIdUrl: payorInfo.backIdUrl || "",
      backIdUrl: "",
      isVerified: true,
      cardLogo: mediflexInfo.cardLogo || "",
      cardBackground: mediflexInfo.cardBackground || "",
      idCardType: mediflexInfo.type,
    }));
  }, [resDigitalId?.mediflexId]);

  // const combinedIds = useMemo(() => {
  //   return !isPayor
  //     ? [...transformedDataForMediflexId, ...newPaginatedIds]
  //     : newPaginatedIds;
  // }, [isPayor, newPaginatedIds, transformedDataForMediflexId]);

  const combinedIds = useMemo(() => {
    const transformedVerifiedIds =
      verifiedIds?.map((id) => ({
        nameOnCard: id.description || "",
        accountName: "",
        accountNumber: "",
        policyNumber: "",
        type: id.type || "",
        description: id.description || "",
        idNo: id.idNo || "",
        id: id.id || "",
        dateVerified: id.dateVerified || "",
        dateCreated: id.dateCreated || "",
        frontIdUrl: id.frontIdUrl || "",
        backIdUrl: id.backIdUrl || "",
        isVerified: true,
        cardLogo: "",
        cardBackground: "",
        principalName: id.principalName || "",
      })) || [];

    return !isPayor
      ? [
          ...transformedDataForMediflexId,
          ...newPaginatedIds,
          ...transformedVerifiedIds,
        ]
      : [...[...newPaginatedIds, ...transformedVerifiedIds]];
  }, [isPayor, newPaginatedIds, transformedDataForMediflexId, verifiedIds]);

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

      {isLoading ? (
        <div className="di-loading-spinner">
          <IonSpinner color={"primary"} />
        </div>
      ) : !isLoading && !isEmpty(combinedIds) ? (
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
