import { doPost, getRequestHeaders } from "../api/api";
import { iApiResponse } from "../types/Global/global";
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
} from "../types/User/users";
import { iLogInCredentialsForm } from "pages/Landing/LoginCredentials/LoginCredentialsForm/LoginCredentialsForm";
import { mapLoginCredentialsDataToApiFormat } from "pages/Landing/LoginCredentials/useLoginCredentialsStore";
const USER_API_URL = import.meta.env.VITE_USER_API_URL;

const APP_PRODUCT_CODE = import.meta.env.VITE_APP_PRODUCT_CODE;

export const loginUser = async ({ email }: { email: string }) => {
  const data = {
    email,
    productCode: APP_PRODUCT_CODE,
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

export const generateOtpSend = async ({ email }: { email: string }) => {
  const data = {
    email,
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

export const validateLoginCredentials = async ( loginData: iLogInCredentialsForm ) => {
  const data = mapLoginCredentialsDataToApiFormat(loginData);
  const url = `${USER_API_URL}/auth/identify-user`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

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
  kppInformation,
}: {
  email: string;
  kppInformation: KPPInformation;
}) => {
  const data = {
    email,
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
  console.log("email --- get member profile --- ", email);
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
    email,
  };
  const url = `${USER_API_URL}/users/is-registered`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return { isExists: response.data.isExists };
};
