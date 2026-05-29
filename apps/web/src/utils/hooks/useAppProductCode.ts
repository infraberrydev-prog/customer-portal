import { useAppSettingsStore } from "stores/global/appSettings";
import { useSubdomainValidator } from "./useSubdomainValidator";
import { APP_PRODUCT_CODE } from "src/api/constants";

export const useAppProductCode = () => {
  const { appSettings } = useAppSettingsStore();
  const { validSubDomain } = useSubdomainValidator();

  const code = validSubDomain ? appSettings?.subdomain || "" : "";
  const finalCode = code.trim().toUpperCase();

  return finalCode ? `${APP_PRODUCT_CODE}-${finalCode}` : APP_PRODUCT_CODE;
};
