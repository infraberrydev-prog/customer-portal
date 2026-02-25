import { useMemo } from "react";
import { activatePurchase, signUpMediflex } from "services/purchases/product-activation";
import { iApiResponse, SignUpParams } from "types/Global/global";
import { useLoginStore } from "pages/Landing/LogIn/useLoginStore";
import { useMNDisplayError } from "./useMNDisplayError";
import { useMutation, useQuery } from "@tanstack/react-query";
import { validProductCode } from "services/purchases/product-activation";
import { ActivateProductData, ActivateProductParams } from "types/Purchases/product-activation";
import { QUERY_KEY } from "services/purchases/purchase";

export const useCheckRedirectionActivate = () => {
  const { setRedirectionActivateProduct } = useLoginStore();
  return useMemo(() => {
    const params = new URLSearchParams(window.location.search);

    const hasMode = params.has("mode");
    const hasCode = params.has("code");
    const retrievedProductCode = params.get("code");
    setRedirectionActivateProduct(hasMode && hasCode);

    return {
      retrievedProductCode,
    };
  }, []);
};

export const useProductValidityChecker = (productCode: string) => {
  return useQuery({
    queryKey: [QUERY_KEY.getProductCodeValidity, productCode],
    queryFn: () => validProductCode({ productCode: productCode }),
    enabled: !!productCode,
    refetchOnWindowFocus: false,
  });
}

export const useProductActivationMutation = (
  callSuccess?: (data: iApiResponse<ActivateProductData>) => void, 
  callError?:() => void
) => {
  const mutation = useMutation({
    mutationFn: async (params: ActivateProductParams) => {
      const response = await activatePurchase({
        params,
      });
      return response;
    },
    onSuccess: callSuccess,
    onError: callError,
  });

  useMNDisplayError({
    error: mutation.error,
    isError: mutation.isError,
  });

  return mutation;
};
