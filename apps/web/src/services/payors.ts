import { doGet, getRequestHeaders } from "../api/api";
import { iApiResponse, iAppConfigSettings } from "../types/Global/global";

const USER_API_URL = import.meta.env.VITE_USER_API_URL;

export const getAppConfig = async ({ payorCode }: { payorCode: string }) => {
  const url = `${USER_API_URL}/payors/app/config/${payorCode}`;
  const headers = await getRequestHeaders();
  const response = await doGet({ url, headers });

  const apiData = response.data as iApiResponse<iAppConfigSettings>;
  return apiData;
};
