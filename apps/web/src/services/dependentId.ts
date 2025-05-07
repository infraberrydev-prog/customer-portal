import { AxiosRequestHeaders } from "axios";
import { doGet, doPost, getRequestHeaders } from "src/api/api";
const USER_API_URL = import.meta.env.VITE_USER_API_URL;

export const dependentIdGenerateToken = async ({
  dependentExternalId,
}: {
  dependentExternalId: string;
}) => {
  const data = { dependentExternalId };
  const url = `${USER_API_URL}/users/dependent/id/generate-token`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return response.data;
};

export const dependentIdValidateToken = async (token: string) => {
  const url = `${USER_API_URL}/users/dependent/id/validate`;

  const headers = {
    Authorization: `Bearer ${token}`,
  } as AxiosRequestHeaders;

  const response = await doGet({ url, headers });

  return response.data;
};

export const dependentIdValidateBirthday = async (
  dobCode: string,
  token: string
) => {
  const url = `${USER_API_URL}/users/id/validate/dob/${dobCode}`;
  const headers = {
    Authorization: `Bearer ${token}`,
  } as AxiosRequestHeaders;
  const response = await doGet({ url, headers });

  const respData = response.data;

  return respData.data;
};
