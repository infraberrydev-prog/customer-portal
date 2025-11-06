import { CardTypes } from "components/MNStackedCard/MNStackedCard";
import { MemberPlanStatusType, MemberStatusType } from "types/Global/constants";

export interface cardAsset {
  logo: string;
  watermark: string;
  background: string;
  thumbnail: string;
}

export interface mediflexCard {
  faceUrl?: string;
  id: string;
  nameOnCard: string;
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string;
  cardNumber: string;
  gender: string;
  dateOfBirth: string;
  birthCountry: string;
  birthProvince: string;
  birthCity: string;
  civilStatus: string;
  nationality: string;
  currStreetAddress: string;
  currBarangay: string;
  currCityMunicipality: string;
  currProvince: string;
  currZipCode: string;
  permStreetAddress: string;
  permBarangay: string;
  permCityMunicipality: string;
  permProvince: string;
  permZipCode: string;
  emailAddress: string;
  mobileNumber: string;
  eSign?: string;
  motherMaidenFirstName: string;
  motherMaidenMiddleName: string;
  motherMaidenLastName: string;
  employmentCompany: string;
  employeeNumber: string;
  employeePosition: string;
  employeeTin: string;
  dateHired: string;
  employmentType: string;
  orgContactNumber: string;
  orgAddress: string;
  authorizedESig: string;
  authorizedSignatory: string;
  accountName?: string;
  accountNumber?: string;
  cardAsset: cardAsset;
  emergencyName: string;
  emergencyAddress: string;
  emergencyMobileNumber: string;
  dateCreated: string;
  dateVerified?: string;
  isVerified: boolean;
  idCardType: string;
  status?: MemberStatusType;
  type: CardTypes;
}

export interface payorCard {
  id: string;
  cardNumber: string;
  gender: string;
  dateOfBirth: string;
  cardAsset: cardAsset;
  dateCreated: string;
  dateVerified?: string;
  isVerified: boolean;
  accountType?: string;
  accountNumber?: string;
  principalName: string;
  policyNumber: string;
  nameOnCard: string;
  coverageStartDate: string;
  coverageEndDate: string;
  statusMovementDate: string;
  maximumCoverageLimit: string;
  relationship: string;
  dependents: string[];
  plan: {
    code: string;
    description: string;
    addOn: string;
  };
  idCardType: string;
  status?: MemberPlanStatusType; // plan status
  type: CardTypes;
}

export interface referralCards {
  brandName: string;
  nameOnCard: string;
  cardAssets: cardAsset;
  type: CardTypes;
}

export interface memberCard {
  mediflexCard: mediflexCard;
  payorCard: payorCard[];
}

export interface otherCards {
  description: string;
  idNo: string;
  frontIdUrl?: string;
  backIdUrl?: string;
  dateVerified: string | null;
  dateCreated: string;
  isVerified: boolean;
  type: CardTypes;
}

export interface stackCards {
  referralCard: referralCards[];
  memberCard: memberCard;
  otherCard: otherCards[];
}