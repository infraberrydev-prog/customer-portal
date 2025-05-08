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

  const headers = await getRequestHeaders();
  const params = {
    token,
  };

  const response = await doGet({ url, headers, params });

  return response.data;
};

export const dependentIdValidateBirthday = async (
  dobCode: string,
  token: string
) => {
  const url = `${USER_API_URL}/users/dependent/id/validate/dob`;
  const headers = await getRequestHeaders();

  const data = {
    dependent_token: token,
    dob_input: dobCode,
  };

  const response = await doPost({ url, headers, data });

  const respData = response.data;

  return respData.data;
};
