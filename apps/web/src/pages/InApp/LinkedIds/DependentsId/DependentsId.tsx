import "./DependentsId.scss";
import { FC, useMemo } from "react";
import { IonLabel, IonSpinner } from "@ionic/react";
import { NoIDsIcon } from "assets";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../../../../stores/global/auth";
import { useIdWidgetStore } from "../IdWidget/useIdWidgetStore";
import { useMemberDependentsStore } from "./useDependentsStore";
import { useBreakpoint } from "utils/global";
import { getMemberDependents } from "services/kpp/members";
import { RENDER_PAGE_IDS } from "../IdWidget/config";
import { isEmpty } from "lodash";
import { iMemberLinkedId } from "types/User/users";
import IdWidget from "./CardWidget/IdWidget";
import { MemberDataForm } from "pages/InApp/Home/EmployeeView/MemberCard/provider";
import { CardTypes } from "components/MNStackedCard/MNStackedCard";
// import MNPagination from "../../../../components/MNPagination/MNPagination";
// import { useMNPagination } from "../../../../utils/hooks/useMNPagination";

interface DependentIdsProps {
  verifiedIds?: iMemberLinkedId[];
}

const DependentsId: FC<DependentIdsProps> = () => {
  const { authUser, isPayor } = useAuthStore();
  const { setDependents, setDependentMemberCardDetails } = useMemberDependentsStore();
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

  const dependentPayorIds = useMemo(() => {
    if (!dependentDataResp?.payorId || isEmpty(dependentDataResp?.payorId)) {
      return [];
    } else {
      const transformedDependentPayorIds =
        dependentDataResp.payorId.map((payor): MemberDataForm => ({
          faceUrl: "",
          id: payor.memberInfo.externalId,
          cardNumber: payor.cardNumber, // to change mapping
          gender: payor.memberInfo.gender,
          dateOfBirth: payor?.memberInfo?.dateOfBirth,
          eSign: "",
          accountNumber: "",
          cardLogo: payor.cardLogo, // to change mapping
          cardBackground: payor.cardBackground, // to change mapping
          cardWatermark: "", // to change mapping
          dateCreated: payor.dateIssued,
          dateVerified: payor.dateIssued,
          isVerified: true,
          accountType: payor.benefitsInformation?.accountType,
          principalName: payor.benefitsInformation?.principalName ?? "",
          policyNumber: payor.benefitsInformation?.policyNo,
          nameOnCard: payor.memberInfo.nameOnCard,
          coverageStartDate: payor.benefitsInformation?.coverageStartDate,
          coverageEndDate: payor.benefitsInformation?.coverageEndDate,
          statusMovementDate: payor.benefitsInformation?.statusMovementDate,
          maximumCoverageLimit: payor.benefitsInformation?.maximumCoverageLimit,
          relationship: payor.benefitsInformation?.relationship ?? "",
          dependents: payor.benefitsInformation?.dependents,
          plan: {
            code: payor.benefitsInformation?.plan.code,
            description: payor.benefitsInformation?.plan.description,
            addOn: payor.benefitsInformation?.plan.addOn,
          },
          type: "MemberCard" as CardTypes,
          idCardType: payor.type,
          status: payor.benefitsInformation?.status,
        }));

      return transformedDependentPayorIds;
      }    
  }, [dependentDataResp?.payorId]);

  const dependentMediflexIds = useMemo(() => {
    if (!dependentDataResp?.mediflexId) {
      return [];
    } else {
      const transformedDependentMediflexIds =
        dependentDataResp.mediflexId.map((mediflexId): MemberDataForm => ({
          faceUrl: authUser?.biometrics?.faceBiometricsUrl ?? "",
          id: mediflexId?.personalInfo?.externalId,
          cardNumber: mediflexId?.cardNumber, // to change mapping
          gender: mediflexId?.personalInfo?.gender,
          dateOfBirth: mediflexId?.personalInfo?.dateOfBirth,
          currStreetAddress: mediflexId?.personalInfo.streetAddress,
          currBarangay: mediflexId?.personalInfo.barangay,
          currCityMunicipality: mediflexId?.personalInfo.cityMunicipality,
          currProvince: mediflexId?.personalInfo.province,
          emailAddress: mediflexId?.personalInfo?.email,
          mobileNumber: mediflexId?.personalInfo?.mobileNo,
          eSign: "",
          employmentCompany: "", // waiting for BE adjustment
          employeeNumber: mediflexId?.employmentInfo?.employeeNo || "",
          employeePosition: mediflexId?.employmentInfo?.position || "",
          employeeTin: "",
          dateHired: mediflexId?.employmentInfo?.hireDate || "",
          employmentType: "", // waiting for BE adjustment
          orgContactNumber: mediflexId?.employmentInfo?.orgContactNo|| "",
          orgAddress: mediflexId?.employmentInfo?.orgAddress || "",
          authorizedESig: "",
          authorizedSignatory: mediflexId?.employmentInfo?.authorizedSignatory || "",
          cardLogo: mediflexId?.cardLogo, // to change mapping
          cardBackground: mediflexId.cardBackground, // to change mapping
          cardWatermark: "", // to change mapping
          emergencyName: mediflexId?.emergencyInfo?.name || "",
          emergencyAddress: mediflexId?.emergencyInfo?.address || "",
          emergencyMobileNumber: mediflexId?.emergencyInfo?.mobileNo || "",
          dateCreated: mediflexId.dateIssued,
          dateVerified: mediflexId.dateIssued,
          isVerified: true,
          accountType: "Dependent",
          nameOnCard: mediflexId.personalInfo.nameOnCard,
          type: "MemberCard" as CardTypes, // "MemberCard" vs "OtherCard"
          idCardType: mediflexId.type, // "mediflex"
      }));

      return transformedDependentMediflexIds;
    }
  }, [dependentDataResp?.mediflexId]);

  const combinedIds = useMemo(() => {
    setDependentMemberCardDetails(
      isPayor
      ? [...dependentPayorIds]
      : [...dependentMediflexIds, ...dependentPayorIds]);
    return isPayor
      ? [...dependentPayorIds]
      : [...dependentMediflexIds, ...dependentPayorIds];
  }, [isPayor, dependentMediflexIds, dependentPayorIds]);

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
