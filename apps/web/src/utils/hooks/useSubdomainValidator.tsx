import { isEmpty } from "lodash";
import { SUB_DOMAINS_SLUGS_CONFIG } from "types/Global/constants";

interface SubdomainValidatorReturn {
  validSubDomain: boolean;
  hostNamePrefix: string | null;
  flattenedHostname: string;
}

export const useSubdomainValidator = (): SubdomainValidatorReturn => {
  const flattenHostNameSlug = (hostname: string): string => {
    const match = hostname.match(/^(dev-|uat-)?(.+?)(-customer)$/);

    if (!match) return hostname;

    const env = match[1] || "";
    const payor = match[2].replace(/-/g, "");
    const suffix = match[3];

    return `${env}${payor}${suffix}`;
  };

  const urlHostname = flattenHostNameSlug(window.location.hostname);
  const hostNamePrefix = urlHostname && !isEmpty(urlHostname) 
    ? urlHostname.split(".")[0] 
    : null;
  
  const keyValue = Object.values(SUB_DOMAINS_SLUGS_CONFIG);
  const validSubDomain = keyValue.some((slug) => urlHostname.includes(slug));

  return {
    validSubDomain,
    hostNamePrefix,
    flattenedHostname: urlHostname
  };
};