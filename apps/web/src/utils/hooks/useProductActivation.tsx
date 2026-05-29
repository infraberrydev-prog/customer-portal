import { useEffect } from "react";
import {
  activatePurchase,
  signUpMediflex,
} from "services/purchases/product-activation";
import { iApiResponse } from "types/Global/global";
import { useLoginStore } from "pages/Landing/LogIn/useLoginStore";
import { useMNDisplayError } from "./useMNDisplayError";
import { useMutation, useQuery } from "@tanstack/react-query";
import { validProductCode } from "services/purchases/product-activation";
import { QUERY_KEY } from "services/purchases/purchase";
import { acceptConsent } from "services/auth";
import { useProfileSetupStore } from "pages/Landing/CreateAccount/useProfileSetupStore";
import {
  ActivateProductData,
  ActivateProductParams,
  SignUpParams,
} from "types/Purchases/product-activation";
import { ConsentModuleType } from "types/Global/global";
import { useAppProductCode } from "./useAppProductCode";

interface CombinedParams {
  signUpPayload: SignUpParams;
  module: ConsentModuleType;
}

export interface SignUpUserParams {
  memberId: string;
  activationCode: string;
}

export const useCheckRedirectionActivate = (fromLogin: boolean) => {
  const { setRedirectionActivateProduct } = useLoginStore();
  const params = new URLSearchParams(window.location.search);

  const hasMode = params.has("mode");
  const hasCode = params.has("code");
  const retrievedProductCode = params.get("code");

  useEffect(() => {
    if (fromLogin) setRedirectionActivateProduct(hasMode && hasCode);
  }, [fromLogin, hasMode, hasCode]);

  return {
    retrievedProductCode,
  };
};

export const useProductValidityChecker = (productCode: string) => {
  return useQuery({
    queryKey: [QUERY_KEY.getProductCodeValidity, productCode],
    queryFn: () => validProductCode({ productCode: productCode }),
    enabled: !!productCode,
    refetchOnWindowFocus: false,
  });
};

export const useProductActivationMutation = (
  callSuccess?: (data: iApiResponse<ActivateProductData>) => void,
  callError?: () => void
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

export const useSignUpProductActivation = (
  callSuccess?: () => void,
  callError?: () => void,
  callMutation?: () => void
) => {
  const { setNewSignupUser } = useProfileSetupStore();
  const appProductCode = useAppProductCode();
  const mutation = useMutation({
    mutationFn: async ({ signUpPayload, module }: CombinedParams) => {
      // 1️⃣ Signup
      const signupResp = await signUpMediflex({
        params: signUpPayload,
        appProductCode,
      });
      const memberId = signupResp.data.externalId;
      setNewSignupUser({
        memberId: memberId,
        activationCode: signUpPayload.activationCode,
      });

      // 2️⃣ Accept consent using returned memberId
      const consentResp = await acceptConsent({
        memberId: String(memberId),
        module,
        isAccepted: true,
      });

      return {
        signupResp,
        consentResp,
        memberId,
      };
    },
    onSuccess: callSuccess,
    onError: callError,
    onMutate: callMutation,
  });

  useMNDisplayError({
    error: mutation.error,
    isError: mutation.isError,
  });

  return mutation;
};
