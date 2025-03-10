import axios from "axios";
import { doPost, getRequestHeaders } from "src/api/api";
import { iApiResponse } from "types/Global/global";
import { iAccountProfile } from "types/User/account";

const API_URL = import.meta.env.VITE_APP_URL;
const USER_API_URL = import.meta.env.VITE_USER_API_URL;

interface iParams {
  searchValue: string;
}
interface iHealtCreditProps {
  params: iParams;
}

export const getData = async ({ params }: iHealtCreditProps) => {
  console.info(params);
  const response = await axios.get(`${API_URL}/dummyAccounts.json`);
  return response.data;
};

export const getAccountProfile = async ({ id }: { id: string }) => {
  const data = {
    id,
  };
  const url = `${USER_API_URL}/accounts/get-account-profile`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({
    url,
    headers,
    data,
  });
  const apiData = response.data as iApiResponse<iAccountProfile>;
  return apiData;
};
