import { CardTypes } from "components/MNStackedCard/MNStackedCard";
import { MemberPlanStatusType, MemberStatusType } from "types/Global/constants";

export interface CardAsset {
  logo: string;
  watermark: string;
  background: string;
  thumbnail: string;
}

export interface MediflexCard {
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
  cardAsset: CardAsset;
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

export interface PayorCard {
  id: string;
  cardNumber: string;
  gender: string;
  dateOfBirth: string;
  cardAsset: CardAsset;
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

export interface ReferralCards {
  payor: {
    code: string;
    name: string;
    cardBackground: string;
    cardLogo: string;
  },
  catalog: {
    id: number;
    name: string;
    description: string;
  }
  type: CardTypes;
}

export interface MemberCard {
  mediflexCard: MediflexCard;
  payorCard: PayorCard[];
}

export interface OtherCards {
  description: string;
  idNo: string;
  frontIdUrl?: string;
  backIdUrl?: string;
  dateVerified: string | null;
  dateCreated: string;
  isVerified: boolean;
  type: CardTypes;
}

export interface StackCards {
  referralCard: ReferralCards[];
  memberCard: MemberCard;
  otherCard: OtherCards[];
}