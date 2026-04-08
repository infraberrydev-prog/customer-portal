import { ResponseMetaData } from "types/Global/global";

export interface iLoaDetails {
  memberName: string;
  accountType: string;
  claimType: string;
  claimNumber: string;
  dateOfRequest: string;
  status: string;
}

export interface Procedure {
  cpt_code: string;
  description: string;
}

export interface ProcedureResponse {
  data: Procedure[];
  meta: {
    totalPages: number;
    totalNumber: number;
    page: number;
    displayPage: number;
  };
}

export interface Hospital {
  facilityCode: string;
  facilityName: string;
}

export interface Specialization {
  id: number;
  code: string;
  description: string;
}

export interface Doctor {
  externalId: string;
  prc: string;
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string;
  birthDate: string;
  gender: string;
  email: string;
  mobileNumber: string;
}

export interface iLoaList {
  loaId: string;
  requestedFor: string;
  loaNumber: string;
  memberName: string;
  accountType: string;
  coverageType: string;
  claimNumber: string;
  dateOfRequest: string;
  dateOfAvailment: string;
  status: string;
}

export interface iLoaListResponse {
  data: iLoaList[];
  meta: ResponseMetaData;
}

export interface LoaDetailsResponse {
  status: {
    success: boolean;
    message: string;
  };
  data: {
    loaId: number;
    coverageType: string;
    loaNumber: string;
    requestedBy: {
      externalId: string;
      name: string;
      memberType: string;
    };
    requestedDate: string;
    status: {
      code: string;
      description: string;
    };
    statusReason: string;
    requestInformation: {
      hospital: {
        code: string;
        name: string;
      };
      specialization: string;
      physician: {
        code: string;
        name: string;
      };
      chiefComplaint: string;
      procedure: {
        cptCode: string;
        cptDescription: string;
        icdCode: string;
      };
      attachments: Array<{
        filename: string;
        fileUrl: string;
        fileSize: string;
      }>;
      approvedAttachement: Array<{
        filename: string;
        fileUrl: string;
      }>;
    };
    memberInformation: {
      firstName: string;
      middleName: string;
      lastName: string;
      suffix: string;
      gender: string;
      birthDate: string;
    };
    cardInformation: {
      policyNumber: string;
      cardNumber: string;
      accountType: string;
      plan: string;
      principalName: string;
      mobileNumber: string;
      emailAdress: string;
    };
  };
}

export interface CoverageRequest {
  accountCode: string;
  memberId: string;
  cardNo: string;
  availmentType: string;
}

export interface Coverage {
  code?: string | undefined;
  name?: string | undefined;
  description?: string | undefined;
}

export interface iAllMemberCoveragesResponse {
  isEligibleForLOARequest: boolean;
}
