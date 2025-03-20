import { AxiosError } from "axios";
import { isEmpty } from "lodash";
import { createBreakpoint } from "react-use";

export const useBreakpoint = createBreakpoint({
  mobile: 350,
  laptop: 1025,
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

export const formatContactNumber = (contactNumber: string) => {
  if (!contactNumber) return;

  return contactNumber.startsWith("0")
    ? `+63${contactNumber.slice(1)}`
    : `+63${contactNumber}`;
};

export const formatCardNumber = (cardNumber: string) => {
  // Remove any non-digit characters (in case the card number is provided with spaces or dashes)
  const cleaned = cardNumber.replace(/\D/g, "");

  // Check if the cleaned card number length is valid
  if (cleaned.length !== 16) {
    return cardNumber; // Return the original card number if it's invalid
  }

  // Format the card number in ####-####-####-####
  return cleaned.replace(/(\d{4})(?=\d)/g, "$1-");
};
