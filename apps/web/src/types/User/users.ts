import { iPlan } from "utils/lib/planUtils";
import {
  CivilStatusType,
  GenderType,
  MemberAccountType,
  MemberPlanStatusType,
  MemberStatusType,
} from "../Global/constants";
import { iGenericLookUpObj } from "../Global/global";
import { UserRoleType } from "../Global/roles";
import { CardAsset, ReferralCards } from "pages/InApp/Home/EmployeeView/provider";

export interface iMemberDetails {
  address: iMemberAddresses;
  biometrics: iMemberbiometrics;
  emergencyContact: iMemberEmergencyContact | null;
  employmentInformation: iMemberEmployment;
  linkedIds: iMemberLinkedId[];
  verifyIds: iMemberLinkedId[];
  profile: iMemberProfile;
  roles: UserRole[];
  accountDetails?: null | iAccountsPayorDetails;
  account: iAccountInformation;
  canRefer?: boolean | null;
}

export interface iAccountsPayorDetails {
  cardNumber: string;
  accountNumber: null | string | number;
  coverageStartDate: string;
  coverageEndDate: string;
  plan: {
    code: string;
    description: string;
    addOn: string;
    // windowPeriod: boolean;   // preparation for Window Period
    // windowEndDate: string;
    // windowInclusion: ?
  };
  maximumCoverageLimit: string;
  accountType: "Principal" | "Dependent" | "Primary";
  relationship: iGenericLookUpObj;
  dependents: iDependentsDetails[];
  payor?: iGenericLookUpObj<string>;
  policyNumber: null | string | number;
}

export interface iDependentsDetails {
  id?: string;
  firstName?: string;
  middleName?: string;
  lastName?: string;
  suffix?: string;
  relationship?: iGenericLookUpObj;
}

export interface iVerifyMemberDetails {
  memberProfile: iMemberDetails;
  currentStep: number;
  isConfirmed: boolean;
  isCompleted: boolean;
  isVerified: boolean;
}

export interface iMemberProfile {
  id: string;
  referrerCode: string;
  status: MemberStatusType;
  statusDescription: string;
  cardInformation: iCardInformation;
  personal: iMemberPersonalInfo;
  nationality: iGenericLookUpObj;
  placeOfBirth: {
    country: iGenericLookUpObj;
    province: iGenericLookUpObj;
    cityMunicipality: iGenericLookUpObj;
  };
}

export interface iCardInformation {
  type: string; // todo: create const type here for cards, not the Linked card but the SYSTEM GENERATED CARDS
  cardNumber: string;
  dateIssued: string;
}

export interface iMemberPersonalInfo {
  firstName: string;
  middleName?: string;
  lastName: string;
  suffix?: string;
  email: null | string;
  contactNumber: null | string;
  gender: iGenericLookUpObj<GenderType>;
  dateOfBirth: string;
  civilStatus: iGenericLookUpObj<CivilStatusType>;
  motherFirstName: string | null;
  motherMiddleName: string | null;
  motherLastName: string | null;
}
export interface iMemberbiometrics {
  faceBiometricsUrl: null | string;
  eSignatureUrl: null | string;
}
export interface iMemberEmployment {
  name: string;
  employeeId: string;
  position: string;
  dateHired: string;
  workEmailAddress: string;
  workMobileNumber: string;
  tinNumber: string;
  grossMonthlySalary: string;
}

export interface iAccountInformation {
  authorizedESignUrl: null | string;
  authorizedSignatory: null | string;
  authorizedSignatoryPosition: null | string;
  id: string;
  logoUrl: null | string;
  name: string;
  orgContactNumber: string;
  orgAddress: iAddress;
  type: iGenericLookUpObj<MemberAccountType>;
  watermarkLogoUrl: string;
}

export interface iMemberAddresses {
  currentAddress: iAddress;
  permanentAddress: iAddress;
}
export interface iMemberEmergencyContact {
  name: string | null;
  address: string | null;
  contactNumber: string | null;
}

export interface iMemberLinkedId {
  type: string;
  description: string;
  id: string;
  idNo?: string;
  cardNumber: string;
  accountNumber?: string;
  policyNumber?: string;
  frontIdUrl: string | null;
  backIdUrl: string | null;
  dateVerified: string | null;
  dateCreated: string;
  isVerified: boolean;
  principalName?: string;
}

export interface iDependentId extends iMemberLinkedId {
  firstName?: string;
  lastName?: string;
  middleName?: string;
  accountName?: string;
  principalName?: string;
  policyNumber: string;
  nameOnCard: string;
  faceUrl?: string;
  cardLogo?: string;
  cardBackground?: string;
  idCardType?: string;
}

export interface iPrincipalMultipleId {
  nameOnCard: string;
  accountName: string;
  accountNumber: string;
  policyNumber: string;
  type: string;
  cardNumber: string;
  id: string;
  dateVerified: string;
  dateCreated: string;
  frontIdUrl?: string;
  backIdUrl?: string;
  isVerified: boolean;
  cardLogo: string;
  cardBackground: string;
  principalName: string;
  idCardType?: string;
}
export interface iPayorMultipleId extends iMemberLinkedId {
  idNo: string; // card number
  nameOnCard: string;
  gender: string;
  dateOfBirth: string;
  principalName: string;
  coverageStartDate: string;
  coverageEndDate: string;
  statusMovementDate?: string;
  dateIssued: string;
  policyNo: string;
  accountType: string;
  maximumCoverageLimit: string;
  dependents: string[];
  payorType: string;
  relationship?: string;
  cardLogo: string;
  cardBackground: string;
  plan: {
    code: string;
    description: string;
    addOn: string;
  };
  idCardType?: string;
  status?: MemberPlanStatusType;
}

export interface iAddress {
  streetAddress: string;
  province: iGenericLookUpObj;
  cityMunicipality: iGenericLookUpObj;
  barangay: iGenericLookUpObj;
  zipCode: string;
}

export interface iAddressString {
  streetAddress: string;
  province: string;
  cityMunicipality: string;
  barangay: string;
  zipCode: string;
}

export interface iLogInCredentials {
  first_name: string;
  last_name: string;
  gender: string;
  birth_year: number;
  mother_maiden_first_name?: string;
  mother_maiden_last_name?: string;
  mobile_no?: string;
}

export interface UserDetails {
  code: string;
  email: string;
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string;
  gender: string;
  phoneNumber: string;
  birthDate: string;
  address: string;
  cityMunicipalCode: string;
  cityMunicipalName: string;
  provinceCode: string;
  provinceName: string;
  postalCode: string;
  is_kpp_member: boolean;
  role: UserRole[];
  roles: UserRole[]; // TODO: BAND-AID revisit this once API get-profile ready
  first_time_login: boolean;
  dateRegistered: string;
  lastDateUpdated: string;
}

export interface iAccountLogin
  extends Omit<
    iAccountInformation,
    | "authorizedESignUrl"
    | "authorizedSignatory"
    | "authorizedSignatoryPosition"
    | "logoUrl"
    | "orgContactNumber"
    | "orgAddress"
    | "watermarkLogoUrl"
  > {}

export interface MemberDetails {
  externalId: string;
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string;
  personalEmail: null | string;
  workEmail: string;
  roles: UserRole[];
  account: iAccountLogin;
  payor: iGenericLookUpObj<string>;
}

export type KppMemberType = "MEMBER" | "DEPENDENT";
export type KppRegistrationType = "NEW" | "TRANSFER";

export interface AuthUser extends iMemberDetails {}

//for multiple policy currently only linkedIds will be touched to avoid bugs in profilepage
export interface AuthUserMultiplePolicy extends iMultiplePolicyData {}

export interface AuthToken {
  token: string;
  tokenExpiry: string;
}

export interface UserRole {
  id: UserRoleType;
  name: string;
}

export interface ValidateUserPassword
  extends Omit<
    UserDetails,
    | "gender"
    | "suffix"
    | "phoneNumber"
    | "birthDate"
    | "address"
    | "cityMunicipalCode"
    | "cityMunicipalName"
    | "provinceCode"
    | "provinceName"
    | "postalCode"
    | "is_kpp_member"
    | "role"
    | "first_time_login"
  > {
  success: boolean;
}

export interface SignUpMediflex {
  roleId: number;
  email: string;
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string;
  phoneNumber: string;
  gender: GenderType;
  birthDate: string;
  address: string;
  city: string;
  postalCode: string;
  isKppMember: boolean;
  data?: KPPInformation;
}

export interface UpdateUserMediflex {
  roleId: number;
  email: string;
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string;
  phoneNumber: string;
  gender: GenderType;
  birthDate: string;
  address: string;
  city: string;
  postalCode: string;
}

export interface KPPInformation {
  philhealth_id: string;
  membership_type: KppMemberType;
  registration_type: KppRegistrationType;
  previous_provider?: string;
  first_choice_provider: string;
  second_choice_provider: string;
  dependent?: KppDependentInformation[];
}

export interface KppDependentInformation {
  first_name: string;
  middle_name: string;
  lastname: string;
  suffix: string;
  previous_provider: string;
  first_choice_provider: string;
  second_choice_provider: string;
}

export interface ViewUserProfile extends Omit<UserDetails, "first_time_login"> {
  userId: number;
}

export interface ViewKppInformation
  extends Omit<
    KPPInformation,
    | "previous_provider"
    | "first_choice_provider"
    | "second_choice_provider"
    | "dependent"
  > {
  beneficiary_id: number;
  philHealthId: string;
  member_previous_provider?: string;
  member_previous_provider_name?: string;
  member_first_choice_provider: string;
  member_first_choice_provider_name: string;
  member_second_choice_provider: string;
  member_second_choice_provider_name: string;
  dependent?: ViewKppDependentInformation[];
  member_previous_provider_location_name?: string;
  member_first_choice_provider_location_name: string;
  member_second_choice_provider_location_name: string;
  dateRegistered: string;
  lastDateUpdated: string;
}

export type DependentType = "MINOR"; // todo this is hardcoded from BE - update this in the future
export type DependentStatus = "PENDING" | "VERIFIED"; // todo this is hardcoded from BE - update this in the future
export interface ViewKppDependentInformation
  extends Omit<
    KppDependentInformation,
    "previous_provider" | "first_choice_provider" | "second_choice_provider"
  > {
  dependent_id: number;
  dependent_previous_provider?: string;
  dependent_previous_provider_name?: string;
  dependent_first_choice_provider: string;
  dependent_first_choice_provider_name: string;
  dependent_second_choice_provider: string;
  dependent_second_choice_provider_name: string;
  dependent_type: DependentType;
  status: DependentStatus;
  dateRegistered: string;
  dependent_previous_provider_location_name?: string;
  dependent_first_choice_provider_location_name: string;
  dependent_second_choice_provider_location_name: string;
}

export interface MemberProfileDisplay {
  currentStep: number;
  isCompleted: boolean;
  isConfirmed: boolean;
  isVerified: boolean;
  memberProfile: iMemberDetails;
}

export interface iDepedentLinkedId {
  accountNumber: string;
  dateVerified: string;
  externalId: string;
  firstName: string;
  idNo: string;
  lastName: string;
  middleName: string;
  accountName: string;
}

export interface iPrincipalId {
  accountNumber: string;
  dateVerified: string;
  externalId: string;
  firstName: string;
  idNo: string;
  lastName: string;
  middleName: string;
  accountName: string;
}

export interface iMultiplePersonalInfo {
  gender: string;
  dateOfBirth: string;
  // streetAddress: string;
  // barangay: string;
  // cityMunicipality: string;
  // province: string;
  email: string;
  mobileNo: string;
  nameOnCard: string;
  externalId: string;
}

//interface for multiple policy
export interface iMediflexIdInfo {
  type: string;
  cardNumber: string;
  dateIssued: string;
  addressInfo: iMultipleAddressInfo;
  personalInfo: iMultiplePersonalInfo;
  employmentInfo: iMultipleEmploymentInfo;
  emergencyInfo: iMultipleEmergencyInfo;
  cardAssets: CardAsset;
}

export interface iMultipleEmploymentInfo {
  name: string;
  employeeNo: string | null;
  position: string | null;
  hireDate: string | null;
  orgContactNo: string;
  orgAddress: string;
  authorizedSignatory: string | null;
}

export interface iMultipleEmergencyInfo {
  name: string | null;
  address: string | null;
  mobileNo: string | null;
}

export interface iMultipleAddressInfo {
  current: iAddressString;
  permanent: iAddressString;
}

export interface iPayorIdInfo {
  type: string;
  cardNumber: string;
  dateIssued: string;
  memberInfo: iMultipleMemberInfo;
  benefitsInformation?: iMultipleBenefitsInfo;
  dateVerified?: string;
  cardAssets: CardAsset;
}

export interface iMultipleMemberInfo {
  nameOnCard: string;
  gender: string;
  dateOfBirth: string;
  externalId: string;
}

export interface iMultipleBenefitsInfo {
  policyNo: string;
  coverageStartDate: string;
  coverageEndDate: string;
  plan: iMultiplePlanInfo;
  accountNumber?: string;
  accountType: string;
  maximumCoverageLimit: string;
  principalName: string | null;
  dependents: string[];
  relationship: string | null;
  status: MemberPlanStatusType;
  statusMovementDate: string;
  isExpired: boolean;
}

export interface iMultiplePlanInfo extends iPlan {
  // Add property specific for this
}

export interface iMultiplePolicyData {
  mediflexId: iMediflexIdInfo;
  payorId: iPayorIdInfo[];
  authRepId?: ReferralCards[];
}

export interface iMultiplePolicyDataDependent {
  mediflexId: iMediflexIdInfoDependent[];
  payorId: iPayorIdInfoDependent[];
}

export interface iMediflexIdInfoDependent {
  type: string;
  cardNumber: string;
  cardAssets: CardAsset;
  dateIssued: string;
  personalInfo: iMultiplePersonalInfo;
  employmentInfo: iMultipleEmploymentInfo;
  emergencyInfo: iMultipleEmergencyInfo;
  addressInfo: iMultipleAddressInfo;
}

export interface iPayorIdInfoDependent {
  type: string;
  cardNumber: string;
  cardAssets: CardAsset;
  dateIssued: string;
  memberInfo: iMultipleMemberInfo;
  benefitsInformation: iMultipleBenefitsInfo;
}

export interface LoginCredentialsData {
  first_name: string;
  middle_name: string;
  last_name: string;
  extension_name?: string;
  gender: string;
  birth_year: number;
  mother_maiden_first_name?: string;
  mother_maiden_last_name?: string;
  mobile_no?: string;
}

export interface iDependentIdGenerateToken {
  success: boolean;
  message: string;
  dependent_token: string;
  dependent_token_expiry: string;
}
