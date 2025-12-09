// import { showToast } from "components/MNToastMessage/MNToastMessage";
import { useEffect } from "react";
import { useMNDialogStore } from "components/MNDialog/store";
import WarningLogOut, { sessionTimeOut } from "routes/WarningLogOut";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { AxiosError } from "axios";
import { iApiResponse } from "types/Global/global";

export interface ErrCallBackFnParams {
  status?: number | null;
  msg?: string;
}

interface AxiosLikeError extends Error {
  response?: { status?: number; data?: unknown };
  status?: number;
}

interface iuseMNDisplayError {
  isError: boolean;
  error: AxiosLikeError | null;
  callBackFn?: (params?: ErrCallBackFnParams) => void;
  showUnexpectedErrorMessage?: boolean;
}

export const useMNDisplayError = ({
  isError,
  error,
  callBackFn,
  showUnexpectedErrorMessage = false,
}: iuseMNDisplayError) => {
  // const { showSnackbar } = useSnackbar(); // TODO: create toast snackbar for future use
  const { showDialog } = useMNDialogStore();
  useEffect(() => {
    // todo: enhance this error display handler
    if (isError) {
      // console.log("error  -- ", JSON.stringify(error));
      // note: commenting this, out of scope based from FSD and ui/ux
      // showSnackbar({
      //   type: "error",
      //   message:
      //     error.response && error.response.data
      //       ? JSON.stringify(error.response.data)
      //       : "404: Request Not Found",
      // });

      const status =
        error?.response?.status || // axios-style
        error?.status || // fetch-style
        null;

      const msg =
        (error as AxiosError<iApiResponse>)?.response?.data?.status?.message ||
        error?.message ||
        "Something went wrong. Please try again.";

      if (status === 440) {
        showDialog({
          dialogComponent: (
            <WarningLogOut
              title={sessionTimeOut.title}
              label={sessionTimeOut.label}
            />
          ),
          hideCloseBtn: true,
        });
      } else if (showUnexpectedErrorMessage) {
        showToast("error", {
          message: msg,
        });
      }
      // TODO: Handle error code properly as some of the http code should not be displayed to the user
      // else if (status !== 404 && status !== 500) {
      //   showToast("error", {
      //     message: error?.message || "An unexpected error occurred",
      //     hideIcon: true,
      //   });
      // }
      if (callBackFn) callBackFn({ status, msg });
    }
  }, [isError, error]);
};
