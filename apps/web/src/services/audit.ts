// import axios from "axios";
import {
  iAuditTrailViewTable,
} from "../types/AuditTrail/audit";
import { doPost, getRequestHeaders } from "src/api/api";

import { iParams } from "types/Global/global";

// const API_URL = import.meta.env.VITE_APP_URL;
const USER_API_URL = import.meta.env.VITE_USER_API_URL;


interface iAuditTrailParam {
  params: iParams;
}

export const getAuditTrailData = async ({ params }: iAuditTrailParam) => {
  console.info(params);
  // const response = await axios.get(`${API_URL}/users/get-audit-logs`);
  const data = {
    ...params
  }
  const url = `${USER_API_URL}/users/get-audit-logs`;
  // const url = `${API_URL}/dummyAudits.json`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  const respData = response.data?.data as iAuditTrailViewTable[];
  console.info(">>> || ", respData)


  return { audits: respData, meta: response.data.meta };
};

export const getAuditsDetailActions = async ({ auditLogId }: { auditLogId: number }) => {
  // const response = await axios.post(`${API_URL}/dummyAuditsDetailActions.json`);
  const data = {
    auditLogId
  }
  const url = `${USER_API_URL}/users/audit-log-by-id`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  const respData = response.data;

  return respData?.data[0] as iAuditTrailViewTable;
};

export const downloadAuditTrail = async ({ params }: iAuditTrailParam) => {
  const data = {
    ...params
  };
  const url = `${USER_API_URL}/users/export-audit-logs`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  const respData = response.data;

  return respData?.data as { downloadUrls: string; };
};

export const downloadAuditTrailDetails = async ({ auditLogId }: { auditLogId: number }) => {
  const data = {
    auditLogId
  };
  const url = `${USER_API_URL}/users/export-audit-log-by-id`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  const respData = response.data;

  return respData?.data as { downloadUrls: string; };
};
