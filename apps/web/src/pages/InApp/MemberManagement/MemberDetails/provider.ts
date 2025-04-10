import { useQuery } from "@tanstack/react-query";
import { isEmpty } from "lodash";
import { useMNDisplayError } from "../../../../utils/hooks/useMNDisplayError";
import { showToast } from "../../../../components/MNToastMessage/MNToastMessage";
import { useMemberManagementStore } from "../store";
import { shallow } from "zustand/shallow";
import { getMemberProfile } from "../../../../services/memberManagement";
import { useEffect } from "react";
import { iMemberInfoForm } from "./EditMemberDetails/MemberInfoForm/MemberInfoForm";
import { iEmployeeInfoForm } from "./EditMemberDetails/EmploymentInfoForm/EmploymentInfoForm";
import {
  iCurrentAddressForm,
  iPermanentAddressForm,
} from "./EditMemberDetails/AddressDetailsForm/AddressDetailsForm";

export const useMemberDetailsProvider = ({
  memberExternalId,
}: {
  memberExternalId: string | null;
}) => {
  const [setMemberDetails, setLoadingMemberDetails] = useMemberManagementStore(
    (store) => [store.setMemberDetails, store.setLoadingMemberDetails],
    shallow
  );

  const {
    data: respMemberProfile,
    isError,
    error,
    isLoading: loadingMemberDetails,
    isFetching: fetchingMemberDetails,
  } = useQuery({
    queryKey: ["GET_MEMBER_DETAILS", memberExternalId],
    queryFn: async () => {
      if (!memberExternalId && isEmpty(memberExternalId)) return;
      const response = await getMemberProfile({
        memberExternalId: memberExternalId ? memberExternalId : "",
      });
      return response.data;
    },
    retry: 1,
  });
  useMNDisplayError({
    isError,
    error,
    callBackFn: () => {
      showToast("error", {
        message: error?.message ?? "Invalid Request: Try again",
      });
    },
  });

  useEffect(() => {
    if (respMemberProfile) {
      const mothersMaidenName = `${
        respMemberProfile?.profile.personal.motherFirstName ?? ""
      } ${respMemberProfile?.profile.personal.motherMiddleName ?? ""} ${
        respMemberProfile?.profile.personal.motherLastName ?? ""
      }`.trim();

      const memberInfoDetails = {
        firstName: respMemberProfile?.profile.personal.firstName,
        lastName: respMemberProfile?.profile.personal.lastName,
        middleName: respMemberProfile?.profile.personal.middleName ?? "",
        extensionName: respMemberProfile?.profile.personal.suffix ?? "",
        civilStatus: respMemberProfile?.profile.personal.civilStatus,
        nationality: respMemberProfile?.profile.nationality,
        gender: respMemberProfile?.profile.personal.gender,
        placeOfBirthCountry: respMemberProfile?.profile.placeOfBirth.country,
        placeOfBirthMunicipality:
          respMemberProfile?.profile.placeOfBirth.cityMunicipality,
        placeOfBirthProvince: respMemberProfile?.profile.placeOfBirth.province,
        personalEmailAddress: respMemberProfile?.profile.personal.email,
        personalMobileNumber: respMemberProfile?.profile.personal.contactNumber,
        dateOfBirth: respMemberProfile?.profile.personal.dateOfBirth,
        mothersMaidenName,
      } as iMemberInfoForm;

      const employeeInfoDetails = {
        employeeNumber: respMemberProfile?.employmentInformation.employeeId,
        position: respMemberProfile?.employmentInformation.position,
        hireDate: respMemberProfile?.employmentInformation.dateHired,
        workEmailAddress:
          respMemberProfile?.employmentInformation.workEmailAddress,
        workMobileNumber:
          respMemberProfile?.employmentInformation.workMobileNumber,
        tinNumber:
          respMemberProfile && respMemberProfile.employmentInformation
            ? respMemberProfile?.employmentInformation.tinNumber.replace(
                /-/g,
                ""
              )
            : "",
        grossMonthlySalary:
          respMemberProfile?.employmentInformation.grossMonthlySalary,
      } as iEmployeeInfoForm;

      const currentAddressInfo = {
        currentStreetAddress:
          respMemberProfile?.address.currentAddress.streetAddress,
        currentProvince: respMemberProfile?.address.currentAddress.province,
        currentMunicipality:
          respMemberProfile?.address.currentAddress.cityMunicipality,
        currentBarangay: respMemberProfile?.address.currentAddress.barangay,
        currentZipCode: respMemberProfile?.address.currentAddress.zipCode,
      } as iCurrentAddressForm;

      const permanentAddressInfo = {
        permanentStreetAddress:
          respMemberProfile?.address.permanentAddress.streetAddress,
        permanentProvince: respMemberProfile?.address.permanentAddress.province,
        permanentMunicipality:
          respMemberProfile?.address.permanentAddress.cityMunicipality,
        permanentBarangay: respMemberProfile?.address.permanentAddress.barangay,
        permanentZipCode: respMemberProfile?.address.permanentAddress.zipCode,
      } as iPermanentAddressForm;

      setMemberDetails({
        memberType: respMemberProfile?.employmentInformation.account.type,
        status: respMemberProfile?.profile.statusDescription ?? "", // status code
        linkedIds: respMemberProfile?.linkedIds,
        verifyIds: respMemberProfile?.verifyIds,
        memberPhoto: respMemberProfile?.biometrics.faceBiometricsUrl ?? "",
        cardInfo: respMemberProfile?.profile.cardInformation,
        externalId: respMemberProfile?.profile.id,
        ...memberInfoDetails,
        ...employeeInfoDetails,
        ...currentAddressInfo,
        ...permanentAddressInfo,
      });
    }
  }, [respMemberProfile, fetchingMemberDetails]);

  useEffect(() => {
    setLoadingMemberDetails(loadingMemberDetails);
  }, [loadingMemberDetails]);
};
