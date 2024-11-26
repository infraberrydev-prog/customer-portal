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
  const errorMsg =
    error.response && !isEmpty(error.response.data)
      ? (error.response?.data as unknown as { errorMessage: string })
          .errorMessage
      : null;
  return errorMsg ? errorMsg : "Invalid Request";
};
