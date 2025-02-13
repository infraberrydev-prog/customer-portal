import axios from "axios";
import {
  iAuditTrailDetailsTable,
  iAuditTrailViewTable,
  ResponseAudits,
} from "../types/AuditTrail/audit";

const API_URL = import.meta.env.VITE_APP_URL;

interface iParams {
  searchValue: string;
}
interface iAuditTrailParam {
  params: iParams;
}

export const getAuditTrailData = async ({ params }: iAuditTrailParam) => {
  console.info(params);
  const response = await axios.get(`${API_URL}/dummyAudits.json`);

  const respData = response.data.audits as ResponseAudits[];
  const audits = respData.map((data) => {
    return {
      ...data,
      user: `<b>${data.firstname} ${data.lastname}</b><br>${data.email}`,
    };
  }) as iAuditTrailViewTable[];

  return { audits, meta: response.data.meta };
};

export const getAuditsDetailActions = async () => {
  const response = await axios.get(`${API_URL}/dummyAuditsDetailActions.json`);

  const respData = response.data as iAuditTrailDetailsTable[];

  return respData;
};
