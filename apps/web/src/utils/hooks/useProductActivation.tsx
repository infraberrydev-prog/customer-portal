import { useMemo } from "react";

export const useProductActivation = () => {
  return useMemo(() => {
    const params = new URLSearchParams(window.location.search);

    const hasMode = params.has("mode");
    const hasCode = params.has("code");
    const productCode = params.get("code");
    const defaultProductCode = "123456";

    const redirectionActivateProduct = hasMode && hasCode;
    const isInvalidProductCode =
      hasCode && productCode !== defaultProductCode;

    return {
      productCode,
      defaultProductCode,
      redirectionActivateProduct,
      isInvalidProductCode,
    };
  }, []);
};
