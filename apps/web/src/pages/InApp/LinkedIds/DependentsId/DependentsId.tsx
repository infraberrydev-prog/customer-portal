import { IonLabel, IonSpinner } from "@ionic/react";
import "./DependentsId.scss";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../../../../stores/global/auth";
import { getMemberDependents } from "../../../../services/kpp/members";
import { useIdWidgetStore } from "../IdWidget/useIdWidgetStore";
import { RENDER_PAGE_IDS } from "../IdWidget/config";
import { isEmpty } from "lodash";
import IdWidget from "./CardWidget/IdWidget";
// import MNPagination from "../../../../components/MNPagination/MNPagination";
// import { useMNPagination } from "../../../../utils/hooks/useMNPagination";
// import { useEffect, useMemo } from "react";
import { NoIDsIcon } from "../../../../assets";
import { useBreakpoint } from "../../../../utils/global";
import { iDependentId, iMemberLinkedId } from "types/User/users";
import { FC, useMemo } from "react";
import { useMemberDependentsStore } from "./useDependentsStore";
// import { iDepedentLinkedId } from "../../../../types/User/users";

interface DependentIdsProps {
  verifiedIds?: iMemberLinkedId[];
}

const DependentsId: FC<DependentIdsProps> = ({ verifiedIds }) => {
  const { authUser, isPayor } = useAuthStore();
  const { setDependents } = useMemberDependentsStore();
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

  const { renderPage } = useIdWidgetStore();

  const { data: dependentDataResp, isLoading } = useQuery({
    queryKey: ["GET_MEMBER_DEPENDENTS", authUser?.profile?.id],
    queryFn: async () => {
      if (renderPage !== RENDER_PAGE_IDS.dependent) return null;
      const response = await getMemberDependents({
        principalExternalId: authUser?.profile?.id ?? "",
      });

      setDependents(response);
      return response;
    },
    retry: 1,
  });

  // useEffect(() => {
  //   if (dependentDataResp && dependentDataResp.length) {
  //     handleSetTotalRows(dependentDataResp.length);
  //     handleSetTotalPages(Math.ceil(dependentDataResp.length / 3));
  //   }
  // }, [dependentDataResp, breakpoint]);

  // if (renderPage !== RENDER_PAGE_IDS.dependent) return;

  // // !note: FE handle this -> Ask BE to Refactor their API
  // const paginatedIds = useMemo(() => {
  //   return dependentDataResp && !isEmpty(dependentDataResp)
  //     ? dependentDataResp.slice((page - 1) * 3, page * 3)
  //     : [];
  // }, [page, dependentDataResp]);

  const newPaginatedIds = useMemo(() => {
    if (!dependentDataResp?.payorId || isEmpty(dependentDataResp?.payorId)) {
      return [];
    }

    // const paginatedPayorIds = resDigitalId.payorId.slice(
    //   (page - 1) * 3,
    //   page * 3
    // );

    // Transform iPayorIdInfo[] to iPrincipalMultipleId[]
    const transformedDataForPayorId: iDependentId[] =
      dependentDataResp.payorId.map((payorInfo) => ({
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
        principalName: payorInfo.benefitsInformation.principalName || "",
        idCardType: payorInfo.type,
      }));

    return transformedDataForPayorId;
  }, [dependentDataResp?.payorId]);

  const transformedDataForMediflexId: iDependentId[] = useMemo(() => {
    if (!dependentDataResp?.mediflexId) {
      return [];
    }

    // Check if mediflexId is an array, if not wrap it in an array
    // const mediflexArray = Array.isArray(resDigitalId.mediflexId)
    //   ? resDigitalId.mediflexId
    //   : [resDigitalId.mediflexId];

    const mediflexArray = dependentDataResp.mediflexId;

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
  }, [dependentDataResp?.mediflexId]);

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
        policyNumber: id.policyNumber || "",
        type: id.type || "",
        description: id.description || "",
        idNo: id.idNo || "",
        id: id.id || "",
        dateVerified: id.dateVerified || "",
        dateCreated: id.dateCreated || "",
        frontIdUrl: id.frontIdUrl || "",
        backIdUrl: id.backIdUrl || "",
        isVerified: true,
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

  return (
    <div className={`di-slide-container ${breakpoint}`}>
      <IonLabel className="di-title">Dependent IDs</IonLabel>
      {isLoading ? (
        <div className="di-loading-spinner">
          <IonSpinner color={"primary"} />
        </div>
      ) : !isLoading && !isEmpty(combinedIds) ? (
        <IdWidget cards={combinedIds} />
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
