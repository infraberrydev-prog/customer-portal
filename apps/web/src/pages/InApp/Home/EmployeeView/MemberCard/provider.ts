import { useAuthStore } from "stores/global/auth";
import { MemberPlanStatusType } from "types/Global/constants";
import { CardTypes } from "components/MNStackedCard/MNStackedCard";
import { useMemo } from "react";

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
  birthCountry?: string;
  birthProvince?: string;
  birthCity?: string;
  civilStatus?: string;
  nationality?: string;
  currStreetAddress?: string;
  currBarangay?: string;
  currCityMunicipality?: string;
  currProvince?: string;
  currZipCode?: string;
  permStreetAddress?: string;
  permBarangay?: string;
  permCityMunicipality?: string;
  permProvince?: string;
  permZipCode?: string;
  emailAddress?: string;
  mobileNumber?: string;
  eSign: string;
  motherMaidenFirstName?: string;
  motherMaidenMiddleName?: string;
  motherMaidenLastName?: string;
  employmentCompany?: string;
  employeeNumber?: string;
  employeePosition?: string;
  employeeTin?: string;
  dateHired?: string;
  employmentType?: string;
  orgContactNumber?: string;
  orgAddress?: string;
  authorizedESig?: string;
  authorizedSignatory?: string;
  accountName?: string;
  accountNumber?: string;
  cardLogo: string;
  cardBackground: string;
  cardWatermark: string;
  emergencyName?: string;
  emergencyAddress?: string;
  emergencyMobileNumber?: string;
  // verifiedIds: iMemberLinkedId[];
  dateCreated: string;
  dateVerified?: string;
  isVerified?: boolean;
  frontIdUrl?: string;
  backIdUrl?: string;
  accountType?: string;
  principalName?: string;
  policyNumber?: string;
  nameOnCard?: string;
  coverageStartDate?: string;
  coverageEndDate?: string;
  statusMovementDate?: string;
  maximumCoverageLimit?: string;
  relationship?: string;
  dependents?: string[];
  plan?: {
    code?: string;
    description?: string;
    addOn?: string;
  };
  type: CardTypes;
  idCardType: string;
  status?: MemberPlanStatusType; // plan status
}

export const useMediflexData = () => {
  const { authUser, authMultiplePolicy } = useAuthStore();

  return useMemo(() => {
    if (!authMultiplePolicy) return [];
    
    return {
      faceUrl: authUser?.biometrics?.faceBiometricsUrl ?? "",
      id: authMultiplePolicy[0].mediflexId.personalInfo.externalId,
      firstName: authUser?.profile.personal.firstName,
      middleName: authUser?.profile.personal.middleName,
      lastName: authUser?.profile.personal.lastName,
      suffix: authUser?.profile.personal.suffix,
      cardNumber: authMultiplePolicy[0].mediflexId.cardNumber, // to change mapping
      gender: authMultiplePolicy[0].mediflexId.personalInfo.gender,
      dateOfBirth: authMultiplePolicy[0].mediflexId.personalInfo.dateOfBirth,
      birthCountry: authUser?.profile?.placeOfBirth?.country.description,
      birthProvince: authUser?.profile?.placeOfBirth?.province.description,
      birthCity: authUser?.profile?.placeOfBirth?.cityMunicipality.description,
      civilStatus: authUser?.profile?.personal?.civilStatus.description,
      nationality: authUser?.profile?.nationality?.description,
      currStreetAddress: authMultiplePolicy[0].mediflexId.personalInfo.streetAddress,
      currBarangay: authMultiplePolicy[0].mediflexId.personalInfo.barangay,
      currCityMunicipality: authMultiplePolicy[0].mediflexId.personalInfo.cityMunicipality,
      currProvince: authMultiplePolicy[0].mediflexId.personalInfo.province,
      currZipCode: authUser?.address?.currentAddress.zipCode,
      permStreetAddress: authUser?.address?.permanentAddress?.streetAddress,
      permBarangay: authUser?.address?.permanentAddress?.barangay.description,
      permCityMunicipality: authUser?.address?.permanentAddress?.cityMunicipality.description,
      permProvince: authUser?.address?.permanentAddress?.province.description,
      permZipCode: authUser?.address?.permanentAddress?.zipCode,
      emailAddress: authMultiplePolicy[0].mediflexId?.personalInfo?.email,
      mobileNumber: authMultiplePolicy[0].mediflexId?.personalInfo?.mobileNo,
      eSign: authUser?.biometrics?.eSignatureUrl,
      motherMaidenFirstName: authUser?.profile?.personal?.motherFirstName,
      motherMaidenMiddleName: authUser?.profile?.personal?.motherMiddleName,
      motherMaidenLastName: authUser?.profile?.personal?.motherLastName,
      employmentCompany: authMultiplePolicy[0].mediflexId?.employmentInfo?.name,
      employeeNumber: authUser?.employmentInformation?.employeeId,
      employeePosition: authUser?.employmentInformation?.position,
      employeeTin: authUser?.employmentInformation?.tinNumber,
      dateHired: authUser?.employmentInformation?.dateHired,
      employmentType: "", // waiting for BE adjustment
      // orgContactNumber: authUser?.account?.orgContactNumber,
      orgContactNumber: "", // waiting for BE adjustment
      // orgAddress: [
      //   authUser?.account?.orgAddress.streetAddress,
      //   authUser?.account?.orgAddress.barangay.description,
      //   authUser?.account?.orgAddress.cityMunicipality.description,
      //   authUser?.account?.orgAddress.province.description,
      //   // authUser?.account?.orgAddress.zipCode,
      // ].join(', '),
      orgAddress: "", // waiting for BE adjustment
      authorizedESig: authUser?.account?.authorizedESignUrl,
      authorizedSignatory: authUser?.account?.authorizedSignatory,
      cardLogo: authMultiplePolicy[0].mediflexId.cardAssets.logo, // to change mapping
      cardBackground: authMultiplePolicy[0].mediflexId.cardAssets.background, // to change mapping
      cardWatermark: authMultiplePolicy[0].mediflexId.cardAssets.watermark, // to change mapping
      emergencyName: authUser?.emergencyContact?.name,
      emergencyAddress: authUser?.emergencyContact?.address,
      emergencyMobileNumber: authUser?.emergencyContact?.contactNumber,
      dateCreated: authMultiplePolicy[0].mediflexId.dateIssued,
      dateVerified: authMultiplePolicy[0].mediflexId.dateIssued,
      isVerified: true,
      nameOnCard: authMultiplePolicy[0].mediflexId.personalInfo.nameOnCard,
      type: "MemberCard" as CardTypes, // "MemberCard" vs "OtherCard"
      idCardType: authMultiplePolicy[0].mediflexId.type, // "mediflex"
    }
  }, [authMultiplePolicy, authUser]);
};

export const usePayorData = (): MemberDataForm[] => {
  const { authMultiplePolicy } = useAuthStore();

  return useMemo(() => {
    if (!authMultiplePolicy) return [];
    return authMultiplePolicy[0].payorId.map((payor): MemberDataForm => ({
      faceUrl: "",
      id: payor.memberInfo.externalId,
      cardNumber: payor.cardNumber, // to change mapping
      gender: payor.memberInfo.gender,
      dateOfBirth: payor?.memberInfo?.dateOfBirth,
      eSign: "",
      accountNumber: "",
      cardLogo: payor.cardAssets.logo, // to change mapping
      cardBackground: payor.cardAssets.background, // to change mapping
      cardWatermark: payor.cardAssets.watermark || "", // to change mapping
      dateCreated: payor.dateIssued,
      dateVerified: payor.dateIssued,
      isVerified: true,
      accountType: payor.benefitsInformation?.accountType,
      principalName: payor.benefitsInformation?.principalName ?? "",
      policyNumber: payor.benefitsInformation?.policyNo,
      nameOnCard: payor.memberInfo.nameOnCard,
      coverageStartDate: payor.benefitsInformation?.coverageStartDate,
      coverageEndDate: payor.benefitsInformation?.coverageEndDate,
      statusMovementDate: payor.benefitsInformation?.statusMovementDate,
      maximumCoverageLimit: payor.benefitsInformation?.maximumCoverageLimit,
      relationship: payor.benefitsInformation?.relationship ?? "",
      dependents: payor.benefitsInformation?.dependents,
      plan: {
        code: payor.benefitsInformation?.plan.code,
        description: payor.benefitsInformation?.plan.description,
        addOn: payor.benefitsInformation?.plan.addOn,
      },
      type: "MemberCard" as CardTypes,
      idCardType: payor.type,
      status: payor.benefitsInformation?.status,
    }));
  }, [authMultiplePolicy]);
};
