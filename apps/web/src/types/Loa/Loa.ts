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
  success: boolean;
  message: string;
  data: Procedure[];
}

export interface Hospital {
  facilityCode: string;
  facilityName: string;
}

export interface HospitalResponse {
  success: boolean;
  message: string;
  data: Hospital[];
}

export interface iLoaList {
  loaId: string;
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
