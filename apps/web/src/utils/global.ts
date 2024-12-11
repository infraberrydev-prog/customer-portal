import { AxiosError } from "axios";
import { isEmpty } from "lodash";
import { createBreakpoint } from "react-use";

export const useBreakpoint = createBreakpoint({
  mobile: 350,
  laptop: 1024,
  tablet: 768,
});

export const EMAIL_CONTACT = "mediflex_contactus@medilink.ph";

export const getApiErrorMsg = (error: AxiosError) => {
  console.log("error --- ", error);
  const errorMsg =
    error.response && !isEmpty(error.response.data)
      ? (error.response?.data as unknown as { message: string }).message
      : null;
  return errorMsg ? errorMsg : "Invalid Request";
};

export const isTokenExpired = (tokenExpiry: string): boolean => {
  console.log("checking.. token..");
  const expiryDate = new Date(tokenExpiry);
  const now = new Date();
  return now >= expiryDate;
};

// Function to start an interval that checks token expiry every minute
export const startTokenExpiryCheck = (
  tokenExpiry: string,
  onLogout: () => void
) => {
  const intervalTime = 60 * 1000; // Check every 60 seconds

  const intervalId = setInterval(() => {
    if (isTokenExpired(tokenExpiry)) {
      console.log("Token expired. Logging out...");
      onLogout();
      clearInterval(intervalId);
    } else {
      console.log("Token still valid.");
    }
  }, intervalTime);

  // Initial check
  if (isTokenExpired(tokenExpiry)) {
    console.log("Token expired. Logging out...");
    onLogout();
    clearInterval(intervalId);
  }

  return intervalId; // Return the interval ID to allow manual clearing if needed
};
