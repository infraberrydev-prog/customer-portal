import { AxiosError } from "axios";
import { isEmpty } from "lodash";
import { createBreakpoint } from "react-use";
import { iFormSearchDropdownProps } from "../types/Global/global";
import dayjs from "dayjs";
import { DEFAULT_DATE_FORMAT } from "./lib/validations";

export const useBreakpoint = createBreakpoint({
  mobile: 340,
  laptop: 1024,
  tablet: 431,
});

export const DEFAULT_COUNTRY_CODE = "PH";
export const DEFAULT_OVERSEAS_OPTION = {
  value: "000000000",
  key: "000000000",
  label: "Overseas",
} as iFormSearchDropdownProps;

export const EMAIL_CONTACT = "mediflex_contactus@medilink.ph";
export const SUPPORT_CONTACT_EMAIL = "support@medilink.ph";
export const SUPPORT_CONTACT_NUM = "(02) 8779-6565";

export const getApiErrorMsg = (error: AxiosError) => {
  //console.log("error --- ", error);
  const errorMsg =
    error.response && !isEmpty(error.response.data)
      ? (error.response?.data as unknown as { message: string }).message
      : null;
  return errorMsg ? errorMsg : "Invalid Request";
};

export const isTokenExpired = (tokenExpiry: string): boolean => {
  const expiryDate = new Date(tokenExpiry);
  const now = new Date();
  return now >= expiryDate;
};

let intervalId: NodeJS.Timeout | null = null;

// Function to start an interval that checks token expiry every minute
export const startTokenExpiryCheck = (
  tokenExpiry: string,
  onLogout: () => void
) => {
  const intervalTime = 60 * 1000; // Check every 60 seconds

  // Clear any existing interval before setting a new one
  if (intervalId) {
    clearInterval(intervalId);
  }

  const checkToken = () => {
    if (isTokenExpired(tokenExpiry)) {
      console.log("Token expired. Logging out...");
      onLogout();
      clearInterval(intervalId!); // Clear the interval after logout
      intervalId = null;
    } else {
      console.log("Token still valid.");
    }
  };

  // Check immediately on function call
  checkToken();

  // Set interval to check periodically
  intervalId = setInterval(checkToken, intervalTime);
};

// Function to clear the interval manually (call this during logout)
export const stopTokenExpiryCheck = () => {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
    console.log("Token expiry check stopped.");
  }
};

export const formatContactNumber = (
  contactNumber: string | null | undefined
): string => {
  if (!contactNumber) return "";

  const normalized = contactNumber.replace(/[\s\-()]/g, "");

  if (normalized.startsWith("+63")) {
    return normalized;
  }

  if (normalized.startsWith("0")) {
    return `+63${normalized.slice(1)}`;
  }

  if (normalized.startsWith("63")) {
    return `+${normalized}`;
  }

  return `+63${normalized}`;
};

// Rigid in only allowing 16 digits to be formatted --> implemented in common.ts
// export const formatCardNumber = (cardNumber: string) => {
//   if (!cardNumber && isEmpty(cardNumber)) return "-";
//   const cleaned = cardNumber.replace(/\D/g, "");
//   if (cleaned.length !== 16) {
//     return cardNumber;
//   }
//   return cleaned.replace(/(\d{4})(?=\d)/g, "$1-");
// };

export const addDay = (date: string, day: number): string => {
  if (!date) return "";
  return dayjs(date).add(day, "day").format(DEFAULT_DATE_FORMAT);
};

export const LOGIN_ERRORS = {
  INVALID_EMAIL: "Invalid Email Address",
  //todo: ask to shorten the message
  ACCOUNT_LOCKED:
    "Your account is temporarily locked due to multiple failed attempts. Please try again later.",
};
