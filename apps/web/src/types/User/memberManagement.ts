interface iMemberBatchUpload {
  batchId: string;
  processStartAt: string;
  processEndAt: string;
}

interface iDownloadMemberBatchUpload {
  downloadUrls: string;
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
  memberId: string;
  name: string;
  gender: string;
  dateOfBirth: string;
  updatedEmailAddress: boolean;
  updatedMobileNumber: boolean;
  hasFaceBio: boolean;
  hasEsignature: boolean;
}

export interface iMemberManagementProps {
  accountId: string | undefined;
  searchValue: string;
  pageNumber: number;
  displayPerPage: number;
  sortBy: string;
  orderBy: string;
  dateFrom: string | undefined;
  dateTo: string | undefined;
  gender: string[];
  status: string[];
}

export interface iMemberManagementList {
  memberExternalId: string;
  name: string;
  gender: string;
  dateOfBirth: string;
  mediflexId: string;
  status: string;
}

interface iMemberManagementMeta {
  page: number;
  totalNumber: number;
  totalPages: number;
  displayPage: number;
}

export interface iMemberManagementResponse {
  status: iDataResponse;
  data: { members: iMemberManagementList[] };
  meta: iMemberManagementMeta;
}

export interface iMemberBatchUploadProps extends iDataResponse {
  data: iMemberBatchUpload;
}

export interface iDownloadMemberBatchUploadProps extends iDataResponse {
  data: iDownloadMemberBatchUpload;
}

export interface iMemberResultBatchUploadProps extends iDataResponse {
  metadata: iMemberResultBatchUpload;
}

export interface iMemberQRDetailsProps {
  status: iDataResponse;
  memberDetails: iMemberQRDetails;
}
