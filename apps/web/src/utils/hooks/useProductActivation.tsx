import { useMemo } from "react";
import { activatePurchase } from "services/purchases/product-activation";
import { useMNDisplayError } from "./useMNDisplayError";
import { useMutation } from "@tanstack/react-query";
import { ActivateProductParams } from "types/Purchases/product-activation";
import { useLoginStore } from "pages/Landing/LogIn/useLoginStore";

export const useCheckRedirectionActivate = () => {
  const { setRedirectionActivateProduct } = useLoginStore();
  return useMemo(() => {
    const params = new URLSearchParams(window.location.search);

    const hasMode = params.has("mode");
    const hasCode = params.has("code");
    const retrievedProductCode = params.get("code");
    // const redirectionActivateProduct = hasMode && hasCode;
    setRedirectionActivateProduct(hasMode && hasCode);

    return {
      retrievedProductCode,
      // redirectionActivateProduct,
    };
  }, []);
};

export const useProductActivationMutation = (callSuccess?: () => void) => {
  const mutation = useMutation({
    mutationFn: async (params: ActivateProductParams) => {
      const response = await activatePurchase({
        params,
      });
      return response;
    },
    onSuccess: callSuccess,
    
  });

  useMNDisplayError({
    error: mutation.error,
    isError: mutation.isError,
  });

  return mutation;
};
