interface iMemberBatchUpload {
  batchId: string;
  processStartAt: string;
  processEndAt: string;
}

export interface iMemberResultBatchUpload {
  totalRecords: number;
  validRecords: number;
  invalidRecords: number;
}

interface iDataResponse {
  success: boolean;
  message: string;
  error?: string;
  statusCode?: number;
}

interface iMemberQRDetails {
  memberId: string,
  name: string,
  gender: string,
  dateOfBirth: string,
  updatedEmailAddress: boolean,
  updatedMobileNumber: boolean,
  hasFaceBio: boolean,
  hasEsignature: boolean
}

export interface iMemberBatchUploadProps extends iDataResponse {
  data: iMemberBatchUpload
}

export interface iMemberResultBatchUploadProps extends iDataResponse {
  metadata: iMemberResultBatchUpload
}

export interface iMemberQRDetailsProps {
  status: iDataResponse,
  memberDetails: iMemberQRDetails
}