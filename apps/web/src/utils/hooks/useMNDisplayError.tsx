import { showToast } from "components/MNToastMessage/MNToastMessage";
import { useEffect } from "react";
import { useMNDialogStore } from "components/MNDialog/store";
import WarningLogOut from "routes/WarningLogOut";

interface AxiosLikeError extends Error {
  response?: { status?: number; data?: unknown };
  status?: number;
}
interface iuseMNDisplayError {
  isError: boolean;
  error: AxiosLikeError | null;
  callBackFn?: () => void;
}

export const useMNDisplayError = ({
  isError,
  error,
  callBackFn,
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

      if (status !== 404) {
        showToast("error", {
          message: error?.message || "An unexpected error occurred",
          hideIcon: true,
        });
      }
      if (status === 440) {
        showDialog({ 
          dialogComponent: 
            <WarningLogOut 
              title="Session Time Out"
              label="Your session has ended automatically due to inactivity. Please log in again."
            />, 
          hideCloseBtn: true 
        });
      }
      if (callBackFn) callBackFn();
    }
  }, [isError, error]);
};
