import { useAuthStore } from "stores/global/auth";
import { iMemberLinkedId } from "types/User/users";

export interface MemberDataForm {
  faceUrl: string,
  id: string,
  firstName: string,
  middleName: string,
  lastName: string,
  cardNumber: string,
  gender: string,
  dateOfBirth: string,
  streetAddress: string,
  barangay: string,
  cityMunicipality: string,
  province: string,
  zipCode: string,
  emailAddress: string,
  mobileNumber: string,
  eSign: string,
  employmentCompany: string,
  employeeNumber: string,
  employeePosition: string,
  dateHired: string,
  employmentType: string,
  orgContactNumber: string,
  orgAddress: string,
  authorizedESig: string,
  authorizedSignatory: string,
  logoUrl: string,
  watermarkLogoUrl: string,
  emergencyName: string,
  emergencyAddress: string,
  emergencyMobileNumber: string,
  verifiedIds: iMemberLinkedId[],
  dateIssued: string,
}

export const useMemberData = (): MemberDataForm => {
  const { authUser, userKppProfile } = useAuthStore();
  console.log("authUser: ", authUser);
  console.log("userKppProfile: ", userKppProfile);

  return {
    faceUrl: authUser?.biometrics.faceBiometricsUrl || "",
    id: authUser?.profile.id || "",
    firstName: authUser?.profile.personal.firstName || "",
    middleName: authUser?.profile.personal.middleName || "",
    lastName: authUser?.profile.personal.lastName || "",
    cardNumber: authUser?.profile.cardInformation.cardNumber || "",
    gender: authUser?.profile.personal.gender.description || "",
    dateOfBirth: authUser?.profile.personal.dateOfBirth || "",
    streetAddress: authUser?.address.currentAddress.streetAddress || "",
    barangay: authUser?.address.currentAddress.barangay.description || "",
    cityMunicipality:
      authUser?.address.currentAddress.cityMunicipality.description || "",
    province: authUser?.address.currentAddress.province.description || "",
    zipCode: authUser?.address.currentAddress.zipCode || "",
    emailAddress: authUser?.profile.personal.email || "",
    mobileNumber: authUser?.profile.personal.contactNumber || "",
    eSign: authUser?.biometrics.eSignatureUrl || "",
    employmentCompany: authUser?.employmentInformation?.account?.name || "",
    employeeNumber: authUser?.employmentInformation.employeeId || "",
    employeePosition: authUser?.employmentInformation.position || "",
    dateHired: authUser?.employmentInformation.dateHired || "",
    employmentType: authUser?.employmentInformation.account.type.code || "",
    orgContactNumber:
      authUser?.employmentInformation.account.orgContactNumber || "",
    orgAddress: [
      authUser?.employmentInformation.account.orgAddress.streetAddress || "",
      authUser?.employmentInformation.account.orgAddress.barangay.description ||
        "",
      authUser?.employmentInformation.account.orgAddress.cityMunicipality
        .description || "",
      authUser?.employmentInformation.account.orgAddress.province.description ||
        "",
      authUser?.employmentInformation.account.orgAddress.zipCode || "",
    ].join(", "),
    authorizedESig:
      authUser?.employmentInformation.account.authorizedESignUrl || "",
    authorizedSignatory:
      authUser?.employmentInformation.account.authorizedSignatory || "",
    logoUrl: authUser?.employmentInformation.account.logoUrl || "",
    watermarkLogoUrl:
      authUser?.employmentInformation.account.watermarkLogoUrl || "",
    emergencyName: authUser?.emergencyContact.name || "",
    emergencyAddress: authUser?.emergencyContact.address || "",
    emergencyMobileNumber: authUser?.emergencyContact.contactNumber || "",
    verifiedIds: authUser?.verifyIds || [],
    dateIssued: authUser?.profile.cardInformation.dateIssued || "",
  };
};

export const useDependentData = (): MemberDataForm => {
  const { authUser, /*userKppProfile*/ } = useAuthStore();

  return {
    faceUrl: "",
    id: "",
    firstName: "Johnny Bravo",
    middleName: "S.",
    lastName: "Dela Cruz",
    cardNumber: "9671090411220078",
    gender: "Male",
    dateOfBirth: "01-JAN-2000",
    streetAddress: "",
    barangay: "",
    cityMunicipality: "",
    province: "",
    zipCode: "",
    emailAddress: "",
    mobileNumber: "",
    eSign: "",
    employmentCompany: "",
    employeeNumber: "",
    employeePosition: "",
    dateHired: "",
    employmentType:  "",
    orgContactNumber: "",
    orgAddress: "",
    authorizedESig: "",
    authorizedSignatory: "",
    logoUrl: authUser?.employmentInformation.account.logoUrl || "",
    watermarkLogoUrl:
      authUser?.employmentInformation.account.watermarkLogoUrl || "",
    emergencyName: "",
    emergencyAddress: "",
    emergencyMobileNumber: "",
    verifiedIds: [],
    dateIssued: "2025-04-29T08:37:51.999Z",
  };
};
