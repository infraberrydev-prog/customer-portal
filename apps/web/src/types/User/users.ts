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
