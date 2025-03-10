// import { iResponseProvinces } from "../types/User/location";
import { doPost, getRequestHeaders } from "../api/api";
import { iMemberBatchUploadProps, iMemberResultBatchUploadProps } from "types/User/memberManagement";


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

  return response.data as iMemberBatchUploadProps;
};


export const memberBatchUploadResult = async ({
  batch_id
}: {
  batch_id: string;
}) => {
  const data = {
    batch_id
  };

  const url = `${USER_API_URL}/users/batch-upload-results`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return response.data as iMemberResultBatchUploadProps;
};

