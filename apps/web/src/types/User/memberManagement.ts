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

export interface iMemberBatchUploadProps extends iDataResponse {
  data: iMemberBatchUpload
}

export interface iMemberResultBatchUploadProps extends iDataResponse {
  metadata: iMemberResultBatchUpload
}