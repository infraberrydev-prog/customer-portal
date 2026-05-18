import { APP_PRODUCT_CODE, doPost, doGet, getRequestHeaders } from "../api/api";
import { ConsentModuleType, iApiResponse } from "../types/Global/global";
import {
  AuthToken,
  SignUpMediflex,
  // UserDetails,
  // ValidateUserPassword,
  ViewKppInformation,
  ViewUserProfile,
  UpdateUserMediflex,
  MemberDetails,
  KPPInformation,
  iMemberDetails,
  iLogInCredentials,
  iMultiplePolicyData,
} from "../types/User/users";
const USER_API_URL = import.meta.env.VITE_USER_API_URL;

export const loginUser = async ({
  email,
  urlHostnameOrigin,
}: {
  email: string;
  urlHostnameOrigin?: string | null;
}) => {
  const data = {
    email,
    productCode: APP_PRODUCT_CODE,
    ...(urlHostnameOrigin && { urlHostnameOrigin }),
  };
  const url = `${USER_API_URL}/auth/login`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return response.data;
};

export const logoutUser = async () => {
  const data = {};
  const url = `${USER_API_URL}/auth/revoke-token`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({ url, headers, data });

  return {
    data: response.data,
  };
};

export const generateOtpSend = async ({ 
  email, 
  urlHostnameOrigin,
}: { 
  email: string, 
  urlHostnameOrigin: string | null; 
}) => {
  const data = {
    email,
    urlHostnameOrigin
  };
  const url = `${USER_API_URL}/auth/otp/generate`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return response.data;
};

export const validateOtp = async ({
  email,
  otp,
}: {
  email: string;
  otp: string;
}) => {
  const data = {
    email,
    otp,
  };
  const url = `${USER_API_URL}/auth/otp/validate`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return response.data;
};

export const validateOTPLogin = async ({
  otp,
  token,
  urlHostnameOrigin,
}: {
  otp: string;
  token: string;
  urlHostnameOrigin: string | null;
}) => {
  const data = {
    otp,
    token,
    urlHostnameOrigin,
  };

  const url = `${USER_API_URL}/auth/validate-login`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return {
    access: response.data.data.access as AuthToken,
    member: response.data.data.member as MemberDetails,
  };
};

export const sendForgotPassword = async ({ email }: { email: string }) => {
  const data = {
    email,
    productCode: APP_PRODUCT_CODE,
  };
  const url = `${USER_API_URL}/auth/forgot-password`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return response.data;
};

// export const validateChangePasswordRequest = async ({
//   changeToken,
// }: {
//   changeToken: string;
// }) => {
//   const data = {
//     token: changeToken,
//   };
//   const url = `${USER_API_URL}/auth/get-user-by-change-password-token`;
//   const headers = await getRequestHeaders();
//   const response = await doPost({ url, headers, data });

//   return response.data as ValidateUserPassword;
// };

// export const updateUserPassword = async ({
//   changeToken,
//   password,
// }: {
//   changeToken: string;
//   password: string;
// }) => {
//   const data = {
//     token: changeToken,
//     password,
//   };
//   const url = `${USER_API_URL}/auth/update-password`;
//   const headers = await getRequestHeaders();
//   const response = await doPost({ url, headers, data });

//   return response.data as ValidateUserPassword;
// };

// export const updateUserCurrentPassword = async ({
//   email,
//   currentPassword,
//   newPassword,
// }: {
//   email: string;
//   currentPassword: string;
//   newPassword: string;
// }) => {
//   const data = {
//     email,
//     currentPassword,
//     newPassword,
//   };
//   const url = `${USER_API_URL}/users/update-current-password`;
//   const headers = await getRequestHeaders(true, "authUser", "authToken");
//   const response = await doPost({ url, headers, data });

//   return response.data as ValidateUserPassword;
// };

export const validateLoginCredentials = async ({
  urlHostnameOrigin,
  loginData,
}: {
  loginData: iLogInCredentials;
  urlHostnameOrigin?: string | null;
}) => {
  const data = {
    ...(urlHostnameOrigin && { urlHostnameOrigin }),
    ...loginData,
  };
  const url = `${USER_API_URL}/auth/identify-user`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });
  //console.log("can't login response: ", response);
  return response.data;
};

export const signUpUser = async (userSignUp: SignUpMediflex) => {
  const data = {
    ...userSignUp,
    productCode: APP_PRODUCT_CODE,
  };
  const url = `${USER_API_URL}/users/signup`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return {
    member: response.data.member as ViewUserProfile,
    konsulta: response.data.konsultaProfile as ViewKppInformation,
  };
};

export const signUpKppUser = async ({
  email,
  memberExternalID,
  kppInformation,
}: {
  email: string;
  memberExternalID: string;
  kppInformation: KPPInformation;
}) => {
  const data = {
    email,
    memberExternalID,
    data: kppInformation,
  };
  const url = `${USER_API_URL}/users/signup/kpp`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({ url, headers, data });

  return response.data;
};

export const getUserProfile = async ({ email }: { email: string }) => {
  const data = {
    productCode: APP_PRODUCT_CODE,
    email,
  };
  const url = `${USER_API_URL}/users/get-member-profile`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({
    url,
    headers,
    data,
  });
  const apiData = response.data as iApiResponse<iMemberDetails>;
  return apiData;
};

export const getDigitalId = async ({ 
  externalId, 
  payorCode 
}:{ 
  externalId: string, 
  payorCode: string 
}) => {
  const data = {
    externalId,
    payorCode,
  };
  const url = `${USER_API_URL}/users/get-digital-ids`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({
    url,
    headers,
    data,
  });
  const apiData = response.data as iApiResponse<iMultiplePolicyData>;
  return apiData;
};

export const updateUserProfile = async (userData: UpdateUserMediflex) => {
  const data = {
    ...userData,
  };
  const url = `${USER_API_URL}/users/update-profile`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({ url, headers, data });

  return {
    member: response.data.member as ViewUserProfile,
  };
};

export const validateUserEmailExists = async ({ email }: { email: string }) => {
  const data = {
    email: email.toLowerCase(),
  };
  const url = `${USER_API_URL}/users/is-registered`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return { 
    isExists: response.data.isExists,
    success: response.data.status.success,
    message: response.data.status.message,
  };
};

export const acceptConsent = async ({
  memberId,
  module,
  isAccepted,
}: {
  memberId: string;
  module: ConsentModuleType;
  isAccepted: boolean;
}) => {
  const data = {
    memberId,
    module,
    isAccepted,
  };

  const url = `${USER_API_URL}/consent/accept-consent`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({ url, headers, data });
  return response.data;
};

export const checkConsent = async ({
  memberId,
  module,
}: {
  memberId: string;
  module: ConsentModuleType;
}) => {
  const url = `${USER_API_URL}/consent/check-consent/${module}/${memberId}`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doGet({ url, headers });
  return response.data;
};
