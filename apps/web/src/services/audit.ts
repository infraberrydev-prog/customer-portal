import axios from "axios";
import { iAuditTrail } from "pages/InApp/AuditTrail/AuditTrailTable/Columns";

const API_URL = import.meta.env.VITE_APP_URL;

interface iParams {
  searchValue: string;
}
interface iAuditTrailParam {
  params: iParams;
}

interface responseAudits {
  id: number,
  firstname: string,
  lastname: string,
  email: string,
  module: string,
  action: string,
  info: string,
  ip: string,
  date: string
}


export const getAuditTrailData = async ({ params }: iAuditTrailParam) => {
  console.info(params)
  const response = await axios.get(`${API_URL}/dummyAudits.json`);

  const respData = response.data.audits as responseAudits[];
  const audits = respData.map((data) => {
    return {
      ...data, user: `<b>${data.firstname} ${data.lastname}</b><br>${data.email}`
    };
  }) as iAuditTrail[];

  return { audits, meta: response.data.meta };
};
