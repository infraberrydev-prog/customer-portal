import { doPost, getRequestHeaders } from "../api/api";
import { iApiResponse } from "../types/Global/global";
import { iVerifyMemberDetails } from "../types/User/users";
import { GenderType } from "../types/Global/constants";

const USER_API_URL = import.meta.env.VITE_USER_API_URL;

const APP_PRODUCT_CODE = import.meta.env.VITE_APP_PRODUCT_CODE;

export const verifyMembers = async ({
  firstName,
  middleName,
  lastName,
  suffix,
  gender,
  dateOfBirth,
}: {
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string;
  gender: GenderType;
  dateOfBirth: string;
}) => {
  const data = {
    productCode: APP_PRODUCT_CODE,
    firstName,
    middleName,
    lastName,
    suffix,
    gender,
    dateOfBirth,
  };
  const url = `${USER_API_URL}/users/verify-member-account`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  const apiData = response.data as iApiResponse<iVerifyMemberDetails>;
  return apiData;
};

// export const validateUserEmailExists = async ({ email }: { email: string }) => {
//   const data = {
//     email,
//   };
//   const encryptedData = mnEncrypt(data);
//   const url = `${KIOSK_API_URL}/is-registered`;
//   const headers = await getRequestHeaders();
//   const response = await doPost({ url, headers, encryptedData });
//   const decryptedResponse = mnDecrypt(response.data.encryptedResponse);
//   return { data: decryptedResponse } as iApiResponse<{
//     status: {
//       success: boolean;
//       message: string;
//     };
//     isExists: boolean;
//   }>;
// };

export const confirmMemberIdentity = async ({
  memberExternalID,
  isConfirmed,
}: {
  memberExternalID: string;
  isConfirmed: boolean;
}) => {
  const data = {
    memberExternalID,
    isConfirmed,
  };
  const url = `${USER_API_URL}/users/confirm-member-identity`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  const apiData = response.data as iApiResponse<iVerifyMemberDetails>;
  return apiData;
};

// export const confirmMemberData = async ({
//   memberExternalID,
//   currentStepNumber,
// }: {
//   memberExternalID: string;
//   currentStepNumber: number;
// }) => {
//   const data = {
//     memberExternalID,
//     currentStepNumber: currentStepNumber + 1, // todo: refactor - Steps at client starts at 0
//   };
//   const url = `${KIOSK_API_URL}/confirm-member-data`;
//   const headers = await getRequestHeaders();
//   const encryptedData = mnEncrypt(data);
//   const response = await doPost({ url, headers, encryptedData });
//   const decryptedResponse = mnDecrypt(
//     response.data.encryptedResponse
//   ) as iApiResponse<unknown>;
//   return decryptedResponse;
// };

// export const saveBio = async ({
//   memberExternalID,
//   currentStepNumber,
//   bioType,
//   photoUrl,
// }: {
//   memberExternalID: string;
//   currentStepNumber: number;
//   bioType: MemberBioType;
//   photoUrl: string;
// }) => {
//   const data = {
//     memberExternalID,
//     url: photoUrl,
//     type: bioType,
//     currentStepNumber: currentStepNumber + 1, // todo: refactor - Steps at client starts at 0
//   };
//   console.log("DATA in API: save-bio-url --- ", data);
//   const url = `${KIOSK_API_URL}/save-bio-url`;
//   const headers = await getRequestHeaders();
//   const encryptedData = mnEncrypt(data);
//   const response = await doPost({ url, headers, encryptedData });
//   const decryptedResponse = mnDecrypt(
//     response.data.encryptedResponse
//   ) as iApiResponse<unknown>;
//   return decryptedResponse;
// };

// export const saveAdditionalInfo = async ({
//   memberExternalID,
//   currentStepNumber,
//   motherMaidenFirstName,
//   motherMaidenMiddleName,
//   motherMaidenLastName,
//   personalEmailAddress,
//   personalMobileNumber,
// }: {
//   memberExternalID: string;
//   currentStepNumber: number;
//   motherMaidenFirstName: string;
//   motherMaidenMiddleName?: string;
//   motherMaidenLastName: string;
//   personalEmailAddress: string;
//   personalMobileNumber: string;
// }) => {
//   const data = {
//     memberExternalID,
//     currentStepNumber: currentStepNumber + 1, // todo: refactor - Steps at client starts at 0
//     motherMaidenFirstName,
//     motherMaidenMiddleName: motherMaidenMiddleName
//       ? motherMaidenMiddleName
//       : null,
//     motherMaidenLastName,
//     personalEmailAddress,
//     personalMobileNumber,
//   };
//   console.log("DATA in API: save-kiosk-additional-info --- ", data);
//   const url = `${KIOSK_API_URL}/save-kiosk-additional-info`;
//   const headers = await getRequestHeaders();
//   const encryptedData = mnEncrypt(data);
//   const response = await doPost({ url, headers, encryptedData });
//   const decryptedResponse = mnDecrypt(
//     response.data.encryptedResponse
//   ) as iApiResponse<unknown>;
//   return decryptedResponse;
// };

// export const submitConfirmedProfile = async ({
//   memberExternalID,
//   currentStepNumber,
// }: {
//   memberExternalID: string;
//   currentStepNumber: number;
// }) => {
//   const data = {
//     memberExternalID,
//     currentStepNumber: currentStepNumber + 1, // todo: refactor - Steps at client starts at 0
//     isCompleted: true,
//   };
//   console.log("DATA in API: submit-member-profile --- ", data);
//   const url = `${KIOSK_API_URL}/submit-member-profile`;
//   const headers = await getRequestHeaders();
//   const encryptedData = mnEncrypt(data);
//   const response = await doPost({ url, headers, encryptedData });
//   const decryptedResponse = mnDecrypt(
//     response.data.encryptedResponse
//   ) as iApiResponse<unknown>;
//   return decryptedResponse;
// };
