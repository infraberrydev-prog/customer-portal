import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import { IS_DEMO } from "types/Global/constants";
import { useSubdomainValidator } from "./useSubdomainValidator";

// TODO: Remove this later once the customer service email by payor can be retrieved from API

export const useCustomerServiceEmailByPayor = (): string => {
  const subdomains = useSubdomainStore();
  if (subdomains.isOona) return "customerservice@oona.ph";
  return "";
};

export const isDemoByPayor = () => {
  const { validSubDomain } = useSubdomainValidator();

  return validSubDomain && IS_DEMO;
};
