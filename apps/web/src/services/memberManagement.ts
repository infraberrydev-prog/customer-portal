import { doGet, doPost, getRequestHeaders } from "../api/api";
import {
  iMemberBatchUploadProps,
  iMemberResultBatchUploadProps,
  iMemberQRDetailsProps,
  iMemberManagementProps,
  iMemberManagementResponse,
  iDownloadMemberBatchUploadProps,
} from "types/User/memberManagement";
import { iApiResponse } from "../types/Global/global";
import { iMemberDetails } from "../types/User/users";
import { MemberPlanStatusType } from "types/Global/constants";

const USER_API_URL = import.meta.env.VITE_USER_API_URL;

export const memberBatchUpload = async ({
  filename,
  fileUrl,
  accountId,
}: {
  filename: string;
  fileUrl: string;
  accountId: string;
}) => {
  const data = {
    file_url: fileUrl,
    file_name: filename,
    account_id: accountId,
  };
  const url = `${USER_API_URL}/users/batch-upload`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return response.data as iMemberBatchUploadProps;
};

export const memberBatchUploadResult = async ({
  batch_id,
}: {
  batch_id: string;
}) => {
  const data = {
    batch_id,
  };

  const url = `${USER_API_URL}/users/batch-upload-results`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return response.data as iMemberResultBatchUploadProps;
};

export const exportMemberBatchUploadResult = async ({
  batch_id,
}: {
  batch_id: string;
}) => {
  const data = {
    batchId: batch_id,
  };

  const url = `${USER_API_URL}/users/export-batch-upload-report`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return response.data as iDownloadMemberBatchUploadProps;
};

export const getMemberQRDetails = async ({
  memberId,
}: {
  memberId: string;
}) => {
  const data = {
    memberId,
  };

  const url = `${USER_API_URL}/users/get-qr-details`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({ url, headers, data });

  const details = response?.data;
  return details?.data as iMemberQRDetailsProps;
};

interface iVerifyMemberPinResponse {
  isValid: boolean;
  message: string;
}

interface iLinkedIdResponse {
  memberExternalID: string;
  idType: string;
  idNumber: string;
  frontIdUrl: string;
  backIdUrl: string;
}

export interface iLinkedIdListResponse {
  type: string;
  description: string;
  idNo: string;
  frontIdUrl?: string;
  backIdUrl?: string;
  dateVerified: string | null;
  dateCreated: string;
  isVerified: boolean;
}
export interface iMemberAccountDetailsResponse {
  name: string;
  id?: string;
  cardNumber: string;
  accountNumber: string;
  accountName: string;
  coverageStartDate: string;
  coverageEndDate: string;
  statusMovementDate?: string;
  plan: {
    code: string;
    description: string;
    addOn: string;
  }; // need to verify the types on BE
  maxCoverageLimit: string;
  accountType: string; // need to verify the types on BE
  relationship: string;
  dateIssued: string;
  faceUrl: string;
  gender: string;
  dateOfBirth: string;
  dependentNames: string[];
  legalAge: boolean;
  signature: string;
  dateHired?: string;
  principalName?: string;
  policyNumber: string;
  type?: string;
  status?: MemberPlanStatusType;
}

export const verifyMemberPin = async ({
  externalId,
  philhealthId,
  frontIdUrl,
  backIdUrl,
}: {
  externalId: string;
  philhealthId: string;
  frontIdUrl: string;
  backIdUrl?: string;
}) => {
  const data = {
    externalId,
    philhealthId,
    frontIdUrl,
    backIdUrl,
  };
  const url = `${USER_API_URL}/users/verify-member-pin`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({
    url,
    headers,
    data,
  });
  const apiData = response.data as iVerifyMemberPinResponse;
  return apiData;
};

export const getMemberList = async ({
  accountId,
  searchValue,
  pageNumber,
  displayPerPage,
  sortBy,
  orderBy,
  dateFrom,
  dateTo,
  gender,
  status,
}: iMemberManagementProps) => {
  const data = {
    accountId,
    searchValue,
    pageNumber,
    displayPerPage,
    sortBy,
    orderBy,
    dateFrom,
    dateTo,
    gender,
    status,
  };

  const url = `${USER_API_URL}/users/get-member-list`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  const details = response?.data;
  return details as iMemberManagementResponse;
};

export const memberLinkNewId = async ({
  memberExternalID,
  idType,
  idNumber,
  frontIdUrl,
  backIdUrl,
}: {
  memberExternalID: string;
  idType: string;
  idNumber: string;
  frontIdUrl: string;
  backIdUrl: string;
}) => {
  const data = {
    memberExternalID,
    idType,
    idNumber,
    frontIdUrl,
    backIdUrl,
  };
  const url = `${USER_API_URL}/users/link-an-id`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({
    url,
    headers,
    data,
  });
  const apiData = response.data as iApiResponse<iLinkedIdResponse>;
  return { ...apiData, data: response.data.linkedID };
};

export const memberEditLinkedId = async ({
  memberExternalID,
  idType,
  idNumber,
  frontIdUrl,
  backIdUrl,
}: {
  memberExternalID: string;
  idType?: string | number;
  idNumber: string;
  frontIdUrl: string;
  backIdUrl: string;
}) => {
  const data = {
    memberExternalID,
    idType,
    idNumber,
    frontIdUrl,
    backIdUrl,
  };
  const url = `${USER_API_URL}/users/edit-linked-id`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({
    url,
    headers,
    data,
  });
  const apiData = response.data as iApiResponse<iLinkedIdResponse>;
  return { ...apiData, data: response.data.linkedID };
};

export const memberDeleteLinkedId = async ({
  memberExternalID,
  idType,
  idNumber,
}: {
  memberExternalID: string;
  idType: string;
  idNumber: string;
}) => {
  const data = {
    memberExternalID,
    idType,
    idNumber,
  };
  const url = `${USER_API_URL}/users/delete-linked-id`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({
    url,
    headers,
    data,
  });
  const apiData = response.data as iApiResponse<iLinkedIdResponse>;
  return { ...apiData, data: response.data.linkedID };
};

export const getMemberProfile = async ({
  memberExternalId,
}: {
  memberExternalId: string;
}) => {
  // console.log("email --- get member profile --- ", memberExternalId);
  const url = `${USER_API_URL}/users/get-member-profile/${memberExternalId}`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doGet({
    url,
    headers,
  });
  const apiData = response.data as iApiResponse<iMemberDetails>;
  return apiData;
};

export const deleteMembers = async ({
  memberExternalIds,
  adminExternalId,
}: {
  memberExternalIds: { ids: string }[];
  adminExternalId: string;
}) => {
  const data = {
    memberExternalIds,
    adminExternalId,
  };
  const url = `${USER_API_URL}/users/delete-member`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({
    url,
    headers,
    data,
  });
  const apiData = response.data as iApiResponse<iMemberDetails>;
  return apiData;
};

export const getMemberLinkIdList = async ({
  memberExternalId,
  pageNumber,
  displayPerPage,
}: {
  memberExternalId: string;
  pageNumber: number;
  displayPerPage: number;
}) => {
  const data = {
    memberExternalId,
    pageNumber,
    displayPerPage,
  };
  const url = `${USER_API_URL}/users/get-member-linked-ids`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({
    url,
    headers,
    data,
  });
  const apiData = response.data as iApiResponse<iLinkedIdListResponse[]>;
  return {
    ...apiData,
    data: response.data.data.linkedIds as iLinkedIdListResponse[],
  };
};

export const getMemberAccountDetails = async ({
  externalId,
}: {
  externalId: string;
}) => {
  const data = {
    externalId,
  };
  const url = `${USER_API_URL}/users/account/details`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({
    url,
    headers,
    data,
  });
  const apiData = response.data as iApiResponse<iMemberAccountDetailsResponse>;
  return apiData;
};
