import { iReimbursementResponse } from "types/Reimbursement/Reimbursement";
import { doGet, doPost, getRequestHeaders } from "../api/api";
import { iApiResponse, iAppConfigSettings } from "../types/Global/global";
import { iPlan } from "utils/lib/planUtils";
import { MemberPlanStatusType } from "types/Global/constants";

const USER_API_URL = import.meta.env.VITE_USER_API_URL;

export interface iMemberDetailsResponse {
  policyNo: string;
  accountType: string;
  externalId: string;
  isDependent: boolean;
  name: string;
  plan: iPlan;
  principalId: string;
  accountCode: string;
  policyStatus: MemberPlanStatusType;
  withEligibleLOACoverage: boolean;
  isExpired: boolean;
}

export const getAppConfig = async ({ payorCode }: { payorCode: string }) => {
  const url = `${USER_API_URL}/payors/app/config/${payorCode}`;
  const headers = await getRequestHeaders();
  const response = await doGet({ url, headers });

  const apiData = response.data as iApiResponse<iAppConfigSettings>;
  return apiData;
};

export const getMembers = async ({ externalId }: { externalId: string }) => {
  const data = {
    externalId,
  };
  const url = `${USER_API_URL}/users/list-principal-dependent`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({
    url,
    headers,
    data,
  });

  const apiData = response.data as iApiResponse<iMemberDetailsResponse[]>;
  return apiData.data;
};

export const getPayorInfo = async ({
  requestorExternalId,
  memberExternalId,
  accountCode,
}: {
  requestorExternalId: string;
  memberExternalId: string;
  accountCode: string;
}) => {
  const data = {
    requestorExternalId,
    memberExternalId,
    accountCode,
  };
  const url = `${USER_API_URL}/users/get-principal-dependent-info`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({
    url,
    headers,
    data,
  });
  const apiData = response.data;
  return apiData;
};

export const getReimburementList = async ({
  externalId,
  searchValue = "",
  status = [],
  claimType = [],
  pageNumber = 1,
  displayPerPage = 10,
  orderBy = "desc",
  dateFrom,
  dateTo,
}: {
  externalId: string;
  searchValue?: string;
  status?: string[];
  claimType?: string[];
  pageNumber?: number;
  displayPerPage?: number;
  orderBy?: string;
  dateFrom?: string;
  dateTo?: string;
}) => {
  const data = {
    externalId,
    searchValue,
    status,
    claimType,
    pageNumber,
    displayPerPage,
    orderBy,
    dateFrom,
    dateTo,
  };
  const url = `${USER_API_URL}/reimbursement/get-reimbursement-list`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({
    url,
    headers,
    data,
  });

  const apiData = response.data as iReimbursementResponse;
  //console.log("API Response in service:", apiData); // Add this debug log
  return apiData;
};
