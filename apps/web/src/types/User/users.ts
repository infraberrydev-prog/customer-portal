import { GenderType } from "../Global/constants";
// {
//   "memberProfile": {
//     "memberExternalId": "OuY7Xk71kP",
//     "accountName": "FX Manufacturing",
//     "mediflexId": null,
//     "memberStatus": "E",
//     "firstName": "Andrei",
//     "middleName": "",
//     "lastName": "Ortiz",
//     "suffix": "",
//     "personalEmail": null,
//     "personalContactNumber": null,
//     "gender": "M",
//     "dateOfBirth": "01-Jan-2000",
//     "motherFirstName": null,
//     "motherMiddleName": null,
//     "motherLastName": null,
//     "civilStatus": "S",
//     "nationality": "Filipino",
//     "placeOfBirthCountry": "Philippines",
//     "placeOfBirthProvince": "012800000",
//     "placeOfBirthCityMun": "012816000",
//     "memberBiometrics": [],
//     "memberRole": [
//       {
//         "roleId": 1
//       },
//       {
//         "roleId": 5
//       }
//     ],
//     "employeeId": "123",
//     "position": "Master",
//     "dateHired": "01-Jan-2000",
//     "workEmailAddress": "jan_ortiz@medilink.ph",
//     "workMobileNumber": "",
//     "tinNumber": "12332112332144",
//     "memberAddress": [
//       {
//         "type": "C",
//         "street_address": "street address",
//         "province": "012800000",
//         "city_municipality": "012816000",
//         "barangay": "012816025",
//         "zip_code": "6833"
//       }
//     ],
//     "emergencyContactName": "Test Contacts",
//     "emergencyContactAddress": "Test Addresses",
//     "emergencyContactNumber": "09876543211",
//     "linkedIds": [],
//     "memberProducts": [
//       {
//         "productCode": "MDFLX-CP"
//       },
//       {
//         "productCode": "MDFY"
//       }
//     ]
//   }
// }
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

export interface AuthUser {
  userDetails: ViewUserProfile;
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
