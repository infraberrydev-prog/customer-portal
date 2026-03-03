import { CardTypes } from "components/MNStackedCard/MNStackedCard";
import { isEmpty } from "lodash";
import { iLinkedIdListResponse } from "services/memberManagement";
import {
  MemberPlanStatusType,
  MemberStatusType,
  validIdsType,
} from "types/Global/constants";
import {
  AuthUser,
  iMediflexIdInfo,
  iMediflexIdInfoDependent,
  iPayorIdInfo,
  iPayorIdInfoDependent,
} from "types/User/users";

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
  cardAssets: CardAsset;
  emergencyName?: string;
  emergencyAddress?: string;
  emergencyMobileNumber?: string;
  dateCreated: string;
  dateVerified?: string;
  isVerified: boolean;
  idCardType: string;
  status?: MemberStatusType;
  type: CardTypes;
  isEmployee: boolean;
}

export interface PayorCard {
  id: string;
  cardNumber: string;
  gender: string;
  dateOfBirth: string;
  cardAssets: CardAsset;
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
    cardAssets: CardAsset;
  };
  catalog: {
    id: number;
    name: string;
    description: string;
    dateIssued: string;
  };
  type: CardTypes;
}

export interface MemberCards {
  mediflexCard: MediflexCard[];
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
  idType: validIdsType;
  type: CardTypes;
}

export interface StackCards {
  referralCards: ReferralCards[];
  memberCards: MemberCards;
  dependentCards: MemberCards;
  otherCards: OtherCards[];
}

export const referralCardsData = (
  referrals: ReferralCards[],
  nameOnCard: string
): ReferralCards[] => {
  if (!referrals) return [];

  return (
    (referrals.map((r: ReferralCards) => ({
      payor: {
        code: r.payor.code,
        name: nameOnCard,
        cardAssets: {
          background: r.payor.cardAssets.background === null || r.payor.cardAssets.background === ""
            ? r.payor.cardAssets.watermark 
            : r.payor.cardAssets.background,
          logo: r.payor.cardAssets.logo,
          watermark: r.payor.cardAssets.watermark,
          thumbnail: r.payor.cardAssets.thumbnail,
        },
      },
      catalog: {
        id: r.catalog.id,
        name: r.catalog.name,
        description: r.catalog.description,
        dateIssued: r.catalog.dateIssued,
      },
      type: "ReferralCard",
    })) as ReferralCards[]) || []
  );
};

export const mediflexCardData = (
  mediflex: iMediflexIdInfo[],
  authUser: AuthUser
): MediflexCard[] => {
  if (!mediflex) return [];

  return (
    (mediflex.map((m) => ({
      id: m.personalInfo.externalId || "",
      nameOnCard: m.personalInfo.nameOnCard || "",
      firstName: authUser?.profile.personal.firstName || "",
      middleName: authUser?.profile.personal.middleName || "",
      lastName: authUser?.profile.personal.lastName || "",
      suffix: authUser?.profile.personal.suffix || "",
      cardNumber: m.cardNumber || "",
      gender: m.personalInfo.gender || "",
      dateOfBirth: m.personalInfo.dateOfBirth || "",
      // currStreetAddress: (m?.addressInfo?.current?.streetAddress as string) || "",
      // currBarangay: (m?.addressInfo?.current?.barangay as string) || "",
      // currCityMunicipality: (m?.addressInfo?.current?.cityMunicipality as string) || "",
      // currProvince: (m?.addressInfo?.current?.province as string) || "",
      currStreetAddress: m?.addressInfo?.permanent?.streetAddress || "",
      currBarangay: m?.addressInfo?.permanent?.barangay || "",
      currCityMunicipality: m?.addressInfo?.permanent?.cityMunicipality || "",
      currProvince: m?.addressInfo?.permanent?.province || "",
      emailAddress: m.personalInfo.email || "",
      mobileNumber: m.personalInfo.mobileNo || "",
      employmentCompany: m.employmentInfo?.name || "",
      employeeNumber: m.employmentInfo?.employeeNo || "",
      employeePosition: m.employmentInfo?.position || "",
      dateHired: m.employmentInfo?.hireDate || "",
      orgContactNumber: m.employmentInfo?.orgContactNo || "",
      orgAddress: m.employmentInfo?.orgAddress || "",
      authorizedSignatory: m.employmentInfo?.authorizedSignatory || "",
      emergencyName: m.emergencyInfo?.name || "",
      emergencyAddress: m.emergencyInfo?.address || "",
      emergencyMobileNumber: m.emergencyInfo?.mobileNo || "",
      dateCreated: m.dateIssued || "",
      isVerified: true,
      idCardType: m.type || "",
      cardAssets: {
        logo: m.cardAssets.logo,
        background: m.cardAssets.background === null || m.cardAssets.background === ""
          ? m.cardAssets.watermark
          : m.cardAssets.background,
        watermark: m.cardAssets.watermark,
        thumbnail: m.cardAssets.thumbnail,
      },
      type: "MemberCard" as CardTypes,
      isEmployee: !isEmpty(m.employmentInfo?.employeeNo),
    })) as MediflexCard[]) || []
  );
};

export const payorCardsData = (payors: iPayorIdInfo[]): PayorCard[] => {
  if (!payors) return [];

  return (
    (payors.map((p) => ({
      id: p.memberInfo.externalId || "",
      cardNumber: p.cardNumber || "",
      gender: p.memberInfo.gender || "",
      dateOfBirth: p.memberInfo.dateOfBirth || "",
      cardAssets: {
        logo: p.cardAssets.logo,
        background: p.cardAssets.background === null || p.cardAssets.background === ""
          ? p.cardAssets.watermark
          : p.cardAssets.background,
        watermark: p.cardAssets.background === null || p.cardAssets.background === ""
          ? "" 
          : p.cardAssets.watermark,
        thumbnail: p.cardAssets.thumbnail,
      },
      dateCreated: p.dateIssued || "",
      dateVerified: p.benefitsInformation?.statusMovementDate || "",
      isVerified: p.benefitsInformation?.status === "A",
      accountType: p.benefitsInformation?.accountType || "",
      accountNumber: p.benefitsInformation?.accountNumber || "",
      principalName: p.benefitsInformation?.principalName || "",
      policyNumber: p.benefitsInformation?.policyNo || "",
      nameOnCard: p.memberInfo.nameOnCard || "",
      coverageStartDate: p.benefitsInformation?.coverageStartDate || "",
      coverageEndDate: p.benefitsInformation?.coverageEndDate || "",
      statusMovementDate: p.benefitsInformation?.statusMovementDate || "",
      maximumCoverageLimit: p.benefitsInformation?.maximumCoverageLimit || "",
      relationship: p.benefitsInformation?.relationship || "",
      dependents: p.benefitsInformation?.dependents || [],
      plan: p.benefitsInformation?.plan || "",
      idCardType: p.type || "",
      status: p.benefitsInformation?.status || "",
      type: "MemberCard",
    })) as PayorCard[]) || []
  );
};

export const mediflexCardDependentData = (
  dependentMediflex: iMediflexIdInfoDependent[]
): MediflexCard[] => {
  if (!dependentMediflex) return [];

  return dependentMediflex.map((dmediflex: iMediflexIdInfoDependent) => ({
    id: dmediflex.personalInfo.externalId || "",
    nameOnCard: dmediflex.personalInfo.nameOnCard || "",
    firstName: dmediflex.personalInfo.nameOnCard || "",
    middleName: dmediflex.personalInfo.nameOnCard || "",
    lastName: dmediflex.personalInfo.nameOnCard || "",
    suffix: dmediflex.personalInfo.nameOnCard || "",
    cardNumber: dmediflex.cardNumber || "",
    gender: dmediflex.personalInfo.gender || "",
    dateOfBirth: dmediflex.personalInfo.dateOfBirth || "",
    // currStreetAddress: (dmediflex?.addressInfo?.current?.streetAddress as string) || "",
    // currBarangay: (dmediflex?.addressInfo?.current?.barangay as string) || "",
    // currCityMunicipality: (dmediflex?.addressInfo?.current?.cityMunicipality as string) || "",
    // currProvince: (dmediflex?.addressInfo?.current?.province as string) || "",
    currStreetAddress: dmediflex?.addressInfo?.permanent?.streetAddress || "",
    currBarangay: dmediflex?.addressInfo?.permanent?.barangay || "",
    currCityMunicipality: dmediflex?.addressInfo?.permanent?.cityMunicipality || "",
    currProvince: dmediflex?.addressInfo?.permanent?.province|| "",
    emailAddress: dmediflex.personalInfo.email || "",
    mobileNumber: dmediflex.personalInfo.mobileNo || "",
    employmentCompany: dmediflex.employmentInfo.name || "",
    employeeNumber: dmediflex.employmentInfo.employeeNo || "",
    employeePosition: dmediflex.employmentInfo.position || "",
    dateHired: dmediflex.employmentInfo.hireDate || "",
    orgContactNumber: dmediflex.employmentInfo.orgContactNo || "",
    orgAddress: dmediflex.employmentInfo.orgAddress || "",
    authorizedSignatory: dmediflex.employmentInfo.authorizedSignatory || "",
    emergencyName: dmediflex.emergencyInfo.name || "",
    emergencyAddress: dmediflex.emergencyInfo.address || "",
    emergencyMobileNumber: dmediflex.emergencyInfo.mobileNo || "",
    dateCreated: dmediflex.dateIssued || "",
    isVerified: true,
    idCardType: dmediflex.type || "",
    cardAssets: {
      logo: dmediflex.cardAssets.logo,
      background: dmediflex.cardAssets.background === null || dmediflex.cardAssets.background === ""
        ? dmediflex.cardAssets.watermark 
        : dmediflex.cardAssets.background,
      watermark: dmediflex.cardAssets.watermark,
      thumbnail: dmediflex.cardAssets.thumbnail,
    },
    type: "MemberCard" as CardTypes,
    isEmployee: false,
  })) as MediflexCard[];
};

export const payorCardsDependentData = (
  dependentPayor: iPayorIdInfoDependent[]
): PayorCard[] => {
  if (!dependentPayor) return [];

  return dependentPayor.map((dpayor: iPayorIdInfoDependent) => ({
    id: dpayor.memberInfo.externalId || "",
    cardNumber: dpayor.cardNumber || "",
    gender: dpayor.memberInfo.gender || "",
    dateOfBirth: dpayor.memberInfo.dateOfBirth || "",
    cardAssets: {
      logo: dpayor.cardAssets.logo || "",
      background: dpayor.cardAssets.background === null || dpayor.cardAssets.background === ""
        ? dpayor.cardAssets.watermark
        : dpayor.cardAssets.background || "",
        watermark: dpayor.cardAssets.background === null || dpayor.cardAssets.background === ""
        ? "" 
        : dpayor.cardAssets.watermark,
      thumbnail: dpayor.cardAssets.thumbnail || "",
    },
    dateCreated: dpayor.dateIssued || "",
    dateVerified: dpayor.benefitsInformation?.statusMovementDate || "",
    isVerified: dpayor.benefitsInformation?.status === "A" || "",
    accountType: dpayor.benefitsInformation?.accountType || "",
    accountNumber: dpayor.benefitsInformation?.accountNumber || "",
    principalName: dpayor.benefitsInformation?.principalName || "",
    policyNumber: dpayor.benefitsInformation?.policyNo || "",
    nameOnCard: dpayor.memberInfo.nameOnCard || "",
    coverageStartDate: dpayor.benefitsInformation?.coverageStartDate || "",
    coverageEndDate: dpayor.benefitsInformation?.coverageEndDate || "",
    statusMovementDate: dpayor.benefitsInformation?.statusMovementDate || "",
    maximumCoverageLimit:
      dpayor.benefitsInformation?.maximumCoverageLimit || "",
    relationship: dpayor.benefitsInformation?.relationship || "",
    dependents: dpayor.benefitsInformation?.dependents || [],
    plan: dpayor.benefitsInformation?.plan || "",
    idCardType: dpayor.type || "",
    status: dpayor.benefitsInformation?.status || "",
    type: "MemberCard" as CardTypes,
  })) as PayorCard[];
};

export const otherCardsData = (
  other: iLinkedIdListResponse[]
): OtherCards[] => {
  if (!other) return [];
  return (
    (other
      .filter((id) => !isEmpty(id.frontIdUrl))
      .map((id) => ({
        description: id.description || "",
        idNo: id.idNo || "",
        frontIdUrl: id.frontIdUrl || "",
        backIdUrl: id.backIdUrl || "",
        dateVerified: id.dateVerified || null,
        dateCreated: id.dateCreated || "",
        isVerified: !!id.isVerified,
        idType: id.type,
        type: "OtherCard" as CardTypes,
      })) as OtherCards[]) || []
  );
};
