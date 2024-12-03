import { GenderType } from "../Global/constants";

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
  first_time_login: boolean;
}

export type KppMemberType = "MEMBER" | "DEPENDENT";
export type KppRegistrationType = "NEW" | "TRANSFER";

export interface AuthUser {
  userDetails: UserDetails;
  token: AuthToken;
}

export interface AuthToken {
  token: string;
  tokenExpiry: string;
}

export interface UserRole {
  roleId: number;
  roleName: string;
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
    | "subscriptionStatus"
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

export interface KPPInformation {
  user_id: number;
  philhealth_id: string;
  membership_type: KppMemberType;
  registration_type: KppRegistrationType;
  previous_provider: string;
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
