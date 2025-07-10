import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";

// TODO: Remove this later once the customer service email by payor can be retrieved from API

export const useCustomerServiceEmailByPayor = (): string => {
  const subdomains = useSubdomainStore();
  if (subdomains.isOona) return "customerservice@oona.ph";
  return "";
};
