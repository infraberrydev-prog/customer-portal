import axios from "axios";
import {
  iAuditTrailDetailsTable,
  iAuditTrailViewTable,
  ResponseAudits,
} from "../types/AuditTrail/audit";
import { doPost, getRequestHeaders } from "src/api/api";

import { iParams } from "types/Global/global";

const API_URL = import.meta.env.VITE_APP_URL;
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
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  const respData = response.data?.data as ResponseAudits[];
  console.info(">>>", respData)
  const audits = respData.map((data) => {
    return {
      ...data,
      user: `<b>${data.name}</b><br>${data.email}`,
      info: ""
    };
  }) as iAuditTrailViewTable[];

  return { audits, meta: response.data.meta };
};

export const getAuditsDetailActions = async () => {
  const response = await axios.post(`${API_URL}/dummyAuditsDetailActions.json`);

  const respData = response.data as iAuditTrailDetailsTable[];

  return respData;
};

export const downloadAuditTrail = async ({ params }: iAuditTrailParam) => {
  const data = {
    ...params
  };
  const url = `${USER_API_URL}/users/export-audit-logs`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  const respData = response.data as { downloadUrl: string; };

  return respData;
};
