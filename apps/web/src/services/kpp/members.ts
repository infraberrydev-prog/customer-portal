import axios from "axios";
import { doPost, getRequestHeaders } from "../../api/api";
import { ViewKppInformation } from "../../types/User/users";

const API_URL = import.meta.env.VITE_APP_URL;
const USER_API_URL = import.meta.env.VITE_USER_API_URL;

interface iParams {
  searchValue: string;
}
interface iMemberDependentProps {
  params: iParams;
}

export const getMemberDependents = async ({
  params,
}: iMemberDependentProps) => {
  console.info(params);
  const response = await axios.get(`${API_URL}dummyMemberDependents.json`);
  return response.data;
};

export const getMemberEncounters = async ({
  params,
}: iMemberDependentProps) => {
  console.info(params);
  const response = await axios.get(`${API_URL}dummyMemberEncounters.json`);
  return response.data;
};

export const getMemberKppProfile = async ({ email }: { email: string }) => {
  const data = {
    email,
  };
  const url = `${USER_API_URL}/users/get-konsulta-profile`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({ url, headers, data });
  return {
    konsulta: response.data.konsulta as ViewKppInformation,
  };
};
