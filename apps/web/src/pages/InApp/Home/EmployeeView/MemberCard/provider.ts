import { useAuthStore } from "stores/global/auth";
import { iMemberLinkedId } from "types/User/users";
// import {
//   formatToTitleCase,
//   formatToTitleCaseExtensionName,
// } from "utils/lib/common";
import { useMemberAccountDetailsStore } from "../store";
import { MemberPlanStatusType } from "types/Global/constants";

export interface MemberDataForm {
  faceUrl: string;
  id: string;
  idNo: string;
  firstName?: string;
  middleName?: string;
  lastName?: string;
  suffix?: string;
  cardNumber: string;
  gender: string;
  dateOfBirth: string;
  streetAddress: string;
  barangay: string;
  cityMunicipality: string;
  province: string;
  zipCode: string;
  emailAddress: string;
  mobileNumber: string;
  eSign: string;
  employmentCompany: string;
  employeeNumber: string;
  employeePosition: string;
  dateHired: string;
  employmentType: string;
  orgContactNumber: string;
  orgAddress: string;
  authorizedESig: string;
  authorizedSignatory: string;
  cardLogo: string;
  cardBackground: string;
  watermarkLogoUrl: string;
  emergencyName: string;
  emergencyAddress: string;
  emergencyMobileNumber: string;
  verifiedIds: iMemberLinkedId[];
  dateIssued: string;
  payor?: string;
  accountNumber: string;
  accountType?: string;
  principalName?: string;
  policyNumber?: string;
  showID?: string;
  nameOnCard?: string;
  coverageStartDate?: string;
  coverageEndDate?: string;
  statusMovementDate?: string;
  maximumCoverageLimit?: string;
  payorType?: string;
  relationship?: string;
  dependents?: string[];
  plan?: {
    code?: string;
    description?: string;
    addOn?: string;
  };
  type?: string;
  idCardType?: string;
  status?: MemberPlanStatusType; // plan status
}

export const useMemberData = () => {
  const { authUser, authMultiplePolicy } = useAuthStore();
  const { memberAccountDetails } = useMemberAccountDetailsStore();

  if (!authMultiplePolicy) return [];
  return {
    showID: authMultiplePolicy[0]?.mediflexId.cardNumber || "",
    faceUrl: authUser?.biometrics?.faceBiometricsUrl || "",
    id: authUser?.profile.id || "",
    idNo: authUser?.profile.id || "",
    firstName: authUser?.profile.personal.firstName || "",
    middleName: authUser?.profile.personal.middleName || "",
    lastName: authUser?.profile.personal.lastName || "",
    suffix: authUser?.profile?.personal?.suffix || "",
    cardNumber: authMultiplePolicy[0]?.mediflexId.cardNumber || "",
    gender: authMultiplePolicy[0]?.mediflexId.personalInfo.gender || "",
    dateOfBirth: authMultiplePolicy[0]?.mediflexId.personalInfo.dateOfBirth || "",
    streetAddress: authMultiplePolicy[0]?.mediflexId.personalInfo.streetAddress || "",
    barangay: authMultiplePolicy[0]?.mediflexId.personalInfo.barangay || "",
    cityMunicipality: authMultiplePolicy[0]?.mediflexId.personalInfo.cityMunicipality || "",
    province: authMultiplePolicy[0]?.mediflexId.personalInfo.province || "",
    zipCode: authUser?.address?.currentAddress?.zipCode || "",
    emailAddress: authMultiplePolicy[0]?.mediflexId.personalInfo.email || "",
    mobileNumber: authMultiplePolicy[0]?.mediflexId.personalInfo.mobileNo || "",
    eSign: authUser?.biometrics?.eSignatureUrl || "",
    employmentCompany: authUser?.account?.name || "",
    employeeNumber: authMultiplePolicy[0]?.mediflexId.employmentInfo.employeeNo || "",
    employeePosition: authMultiplePolicy[0]?.mediflexId.employmentInfo.position || "",
    dateHired: authMultiplePolicy[0]?.mediflexId.employmentInfo.hireDate || "",
    employmentType: authUser?.account.type.code || "",
    orgContactNumber: authMultiplePolicy[0]?.mediflexId.employmentInfo.orgContactNo || "",  // wrong mapping from BE -- policy holder address
    orgAddress: authMultiplePolicy[0]?.mediflexId.employmentInfo.orgAddress || "",  // wrong mapping from BE -- policy holder mobile
    authorizedESig: authUser?.account.authorizedESignUrl || "",
    authorizedSignatory: authMultiplePolicy[0]?.mediflexId.employmentInfo.authorizedSignatory || "",
    cardLogo: authMultiplePolicy[0]?.mediflexId.cardLogo || "",
    cardBackground: authMultiplePolicy[0]?.mediflexId.cardBackground || "",
    watermarkLogoUrl: authUser?.account.watermarkLogoUrl || "",
    emergencyName: authMultiplePolicy[0]?.mediflexId.emergencyInfo.name || "",
    emergencyAddress: authMultiplePolicy[0]?.mediflexId.emergencyInfo.address || "",
    emergencyMobileNumber: authMultiplePolicy[0]?.mediflexId.emergencyInfo.mobileNo || "",
    verifiedIds: authUser?.verifyIds || [],
    dateIssued: authUser?.profile.cardInformation.dateIssued || "",
    payor:
      authUser?.accountDetails && authUser?.accountDetails?.payor
        ? authUser?.accountDetails?.payor?.description
        : "",
    accountNumber:
      authUser?.accountDetails && authUser?.accountDetails.accountNumber
        ? authUser?.accountDetails?.accountNumber.toString()
        : "",
    accountType: authUser?.accountDetails?.accountType,
    policyNumber:
      authUser?.accountDetails && authUser?.accountDetails?.policyNumber
        ? authUser?.accountDetails?.policyNumber.toString()
        : "",
    principalName: memberAccountDetails?.principalName || "",
    idCardType: authMultiplePolicy[0].mediflexId.type || "",
    nameOnCard: authMultiplePolicy[0].mediflexId.personalInfo.nameOnCard || "",
  } as MemberDataForm;
};
