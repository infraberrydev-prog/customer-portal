import {
  CivilStatusType,
  GenderType,
  MemberStatusType,
} from "../Global/constants";
import { iViewLocation } from "./location";

export interface iMemberDetails {
  address: iMemberAddresses;
  biometricts: iMemberBiometricts;
  emergencyContact: iMemberEmergencyContact;
  employmentInformation: iMemberEmployment;
  linkedIds: iMemberLinkedId[];
  profile: iMemberProfile;
  roles: UserRole[];
}

export interface iMemberProfile {
  id: string;
  accountId: string;
  accountName: string;
  status: MemberStatusType;
  statusDescription: string;
  personal: iMemberPersonalInfo;
  mediflexId: string;
  nationality: {
    code: string;
    description: string;
  };
  placeOfBirth: {
    country: iViewLocation;
    province: iViewLocation;
    cityMunicipality: iViewLocation;
  };
}

export interface iMemberPersonalInfo {
  firstName: string;
  middleName?: string;
  lastName: string;
  suffix?: string;
  email: null | string;
  contactNumber: null | string;
  gender: {
    code: GenderType;
    description: string;
  };
  dateOfBirth: string;
  civilStatus: {
    code: CivilStatusType;
    description: string;
  };
  motherFirstName: string | null;
  motherMiddleName: string | null;
  motherLastName: string | null;
}
export interface iMemberBiometricts {
  faceUrl: null | string;
  signatureUrl: null | string;
}
export interface iMemberEmployment {
  employeeId: string;
  position: string;
  dateHired: string;
  workEmailAddress: string;
  workMobileNumber: string;
  tinNumber: string;
  grossMonthlySalary: string;
}
export interface iMemberAddresses {
  currentAddress: iAddress;
  permanentAddress: iAddress;
}
export interface iMemberEmergencyContact {
  name: string;
  address: string;
  phone: string;
}

export interface iMemberLinkedId {
  type: string;
  description: string;
  idNo: string;
  frontIdUrl: string | null;
  backIdUrl: string | null;
  dateVerified: string | null;
  dateCreated: string;
  isVerified: boolean;
}

export interface iAddress {
  streetAddress: string;
  province: iViewLocation;
  cityMunicipality: iViewLocation;
  barangay: iViewLocation;
  zipCode: string;
}

export interface iLogInCredentials {
  firstName: string;
  middleName: string;
  noMiddleName?: boolean;
  lastName: string;
  extensionName?: string;
  gender: string;
  yearOfBirth: number;
  mothersMaidenFirstName: string;
  mothersMaidenLastName: string;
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

export interface MemberDetails {
  externalId: string;
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string;
  personalEmail: null | string;
  workEmail: string;
  roles: UserRole[];
}

export type KppMemberType = "MEMBER" | "DEPENDENT";
export type KppRegistrationType = "NEW" | "TRANSFER";

export interface AuthUser extends iMemberDetails {}

export interface AuthToken {
  token: string;
  tokenExpiry: string;
}

export interface UserRole {
  id: number;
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
