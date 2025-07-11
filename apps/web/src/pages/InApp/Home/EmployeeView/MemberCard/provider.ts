import { useAuthStore } from "stores/global/auth";
import { iMemberLinkedId } from "types/User/users";
import {
  formatToTitleCase,
  formatToTitleCaseExtensionName,
} from "utils/lib/common";
import { useMemberAccountDetailsStore } from "../store";
import { MemberPlanStatusType } from "types/Global/constants";

export interface MemberDataForm {
  faceUrl: string;
  id: string;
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
  const { authUser } = useAuthStore();
  const { memberAccountDetails } = useMemberAccountDetailsStore();

  return {
    showID: authUser?.accountDetails?.cardNumber,
    faceUrl: authUser?.biometrics?.faceBiometricsUrl || "",
    id: authUser?.profile.id || "",
    firstName: authUser?.profile.personal.firstName || "",
    middleName: authUser?.profile.personal.middleName || "",
    lastName: authUser?.profile.personal.lastName || "",
    suffix: authUser?.profile?.personal?.suffix || "",
    cardNumber: authUser?.profile.cardInformation.cardNumber || "",
    gender: authUser?.profile.personal.gender.description || "",
    dateOfBirth: authUser?.profile.personal.dateOfBirth || "",
    streetAddress: authUser?.address?.currentAddress?.streetAddress || "",
    barangay: authUser?.address?.currentAddress?.barangay.description || "",
    cityMunicipality:
      authUser?.address?.currentAddress?.cityMunicipality.description || "",
    province: authUser?.address?.currentAddress?.province.description || "",
    zipCode: authUser?.address?.currentAddress?.zipCode || "",
    emailAddress: authUser?.profile.personal.email || "",
    mobileNumber: authUser?.profile.personal.contactNumber || "",
    eSign: authUser?.biometrics?.eSignatureUrl || "",
    employmentCompany: authUser?.account?.name || "",
    employeeNumber: authUser?.employmentInformation?.employeeId || "",
    employeePosition: authUser?.employmentInformation?.position || "",
    dateHired: authUser?.employmentInformation?.dateHired || "",
    employmentType: authUser?.account.type.code || "",
    orgContactNumber: authUser?.account.orgContactNumber || "",
    orgAddress: [
      authUser?.account.orgAddress.streetAddress || "",
      authUser?.account.orgAddress.barangay.description || "",
      authUser?.account.orgAddress.cityMunicipality.description || "",
      authUser?.account.orgAddress.province.description || "",
      authUser?.account.orgAddress.zipCode || "",
    ].join(", "),
    authorizedESig: authUser?.account.authorizedESignUrl || "",
    authorizedSignatory: authUser?.account.authorizedSignatory || "",
    cardLogo: authUser?.account.logoUrl || "",
    cardBackground: "",
    watermarkLogoUrl: authUser?.account.watermarkLogoUrl || "",
    emergencyName: authUser?.emergencyContact?.name || "",
    emergencyAddress: authUser?.emergencyContact?.address || "",
    emergencyMobileNumber: authUser?.emergencyContact?.contactNumber || "",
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
    principalName: memberAccountDetails?.principalName,
    fullName: [
      formatToTitleCase(authUser?.profile?.personal?.firstName) || "",
      formatToTitleCase(
        authUser?.profile?.personal?.middleName
          ? authUser?.profile?.personal?.middleName.charAt(0) + "."
          : ""
      ) || "",
      formatToTitleCase(authUser?.profile?.personal?.lastName) || "",
      formatToTitleCaseExtensionName(
        authUser?.profile?.personal?.suffix
          ? authUser?.profile?.personal?.suffix
          : ""
      ) || "",
    ].join(" "),
  };
};
