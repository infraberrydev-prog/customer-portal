// import { iResponseProvinces } from "../types/User/location";
import { doPost, getRequestHeaders } from "../api/api";


const USER_API_URL = import.meta.env.VITE_USER_API_URL;

export const memberBatchUpload = async ({
  filename,
  fileUrl,
  accountId
}: {
  filename: string;
  fileUrl: string;
  accountId: string;
}) => {
  const data = {
    file_url: fileUrl,
    file_name: filename,
    account_id: accountId
  };
  const url = `${USER_API_URL}/users/batch-upload`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return response.data as {
    success: boolean;
    message: string;
  };
};