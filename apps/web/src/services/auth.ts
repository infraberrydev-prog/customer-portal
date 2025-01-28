import { doPost, getRequestHeaders } from "../api/api";
import {
  AuthToken,
  KPPInformation,
  SignUpMediflex,
  UserDetails,
  ValidateUserPassword,
  ViewKppInformation,
  ViewUserProfile,
  UpdateUserMediflex,
} from "../types/User/users";
const USER_API_URL = import.meta.env.VITE_USER_API_URL;

const APP_PRODUCT_CODE = import.meta.env.VITE_APP_PRODUCT_CODE;

// static data for HR
const user = {
  "userId": 92,
  "code": "LPkLTjoIsE",
  "email": "",
  "firstName": "John",
  "middleName": "",
  "lastName": "Doe",
  "suffix": "",
  "gender": "M",
  "phoneNumber": "9171717171",
  "birthDate": "2007-01-01T00:00:00.000Z",
  "address": "Makati",
  "cityMunicipalCode": "CMC32",
  "cityMunicipalName": "Alfonso",
  "provinceCode": "PC24",
  "provinceName": "Cavite",
  "postalCode": "",
  "is_kpp_member": true,
  "dateRegistered": "2025-01-15T06:28:46.651Z",
  "role": [
    {
      "roleId": 2,
      "roleName": "HR Admin"
    }
  ],
  "lastDateUpdated": "2025-01-15T06:29:37.856Z",
  "first_time_login": false
}

export const loginUser = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  const data = {
    email,
    password,
    productCode: APP_PRODUCT_CODE,
  };
  // simulate hr account
  if (email.toLowerCase().includes("hr")) {
    return { "success": true, "message": "Email sent!" }
  }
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

  // simulate hr account
  if (email.toLowerCase().includes("hr")) {
    const response = {
      "success": true,
      "access": {
        "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImN1c3RvbWVyZW1haWxfMDFAeW9wbWFpbC5jb20iLCJzdWIiOjkyLCJqdGkiOiI5SGZqT3VaajZNIiwiaWF0IjoxNzM3OTU2OTU2LCJleHAiOjE3Mzc5NjA1NTZ9.6nQTVK5td7Ej41fHvX_ZZwJKSclNq3I35cwHTItfdsQ",
        "tokenExpiry": "2025-12-27 14:49:16"
      },
      "user": {...user, email: email}
    }

    return {
      access: response.access as AuthToken,
      user: response.user as UserDetails,
    };
  }


  const url = `${USER_API_URL}/auth/validate-login`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return {
    access: response.data.access as AuthToken,
    user: response.data.user as UserDetails,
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

export const validateChangePasswordRequest = async ({
  changeToken,
}: {
  changeToken: string;
}) => {
  const data = {
    token: changeToken,
  };
  const url = `${USER_API_URL}/auth/get-user-by-change-password-token`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return response.data as ValidateUserPassword;
};

export const updateUserPassword = async ({
  changeToken,
  password,
}: {
  changeToken: string;
  password: string;
}) => {
  const data = {
    token: changeToken,
    password,
  };
  const url = `${USER_API_URL}/auth/update-password`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return response.data as ValidateUserPassword;
};

export const updateUserCurrentPassword = async ({
  email,
  currentPassword,
  newPassword,
}: {
  email: string;
  currentPassword: string;
  newPassword: string;
}) => {
  const data = {
    email,
    currentPassword,
    newPassword,
  };
  const url = `${USER_API_URL}/users/update-current-password`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({ url, headers, data });

  return response.data as ValidateUserPassword;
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
    user: response.data.user as ViewUserProfile,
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

  return response.data as ValidateUserPassword;
};

export const getUserProfile = async ({ email }: { email: string }) => {
  const data = {
    productCode: APP_PRODUCT_CODE,
    email,
  };
  if (email.toLowerCase().includes("hr")) {
    return {
      user: {...user, email: email}
    }
  }

  const url = `${USER_API_URL}/users/get-profile`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({ url, headers, data });

  return {
    user: response.data.user as ViewUserProfile,
  };
};

export const updateUserProfile = async (userData: UpdateUserMediflex) => {
  const data = {
    ...userData,
  };
  const url = `${USER_API_URL}/users/update-profile`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({ url, headers, data });

  return {
    user: response.data.user as ViewUserProfile,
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
