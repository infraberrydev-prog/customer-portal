import { useEffect } from "react";

interface iuseMNDisplayError {
  isError: boolean;
  error: Error | null;
  callBackFn?: () => void;
}

export const useMNDisplayError = ({
  isError,
  error,
  callBackFn,
}: iuseMNDisplayError) => {
  // const { showSnackbar } = useSnackbar(); // TODO: create toast snackbar for future use

  useEffect(() => {
    // todo: enhance this error display handler
    if (isError) {
      console.log("error  -- ", JSON.stringify(error));
      // note: commenting this, out of scope based from FSD and ui/ux
      // showSnackbar({
      //   type: "error",
      //   message:
      //     error.response && error.response.data
      //       ? JSON.stringify(error.response.data)
      //       : "404: Request Not Found",
      // });

      if (callBackFn) callBackFn();
    }
  }, [isError, error]);
};
