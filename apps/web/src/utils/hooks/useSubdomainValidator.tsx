import { isEmpty } from "lodash";
import {
  DEBUG_SUBDOMAIN,
  SUB_DOMAINS_SLUGS_CONFIG,
} from "types/Global/constants";

interface SubdomainValidatorReturn {
  validSubDomain: boolean;
  hostNamePrefix: string | null;
  // flattenedHostname: string;
}

// export const flattenHostNameSlug = (hostname: string): string => {
//   const match = hostname.match(/^(dev-|uat-)?(.+?)$/);

//   if (!match) return hostname;

//   const env = match[1] || "";
//   const payor = match[2];
//   const suffix = match[3];

//   return `${env}${payor}${suffix}`;
// };

export const useSubdomainValidator = (): SubdomainValidatorReturn => {
  const urlHostname = DEBUG_SUBDOMAIN
    ? DEBUG_SUBDOMAIN
    : window.location.hostname;
  const hostNamePrefix =
    urlHostname && !isEmpty(urlHostname) ? urlHostname.split(".")[0] : null;

  const keyValue = Object.values(SUB_DOMAINS_SLUGS_CONFIG);
  const validSubDomain = DEBUG_SUBDOMAIN
    ? true
    : keyValue.some((slug) => urlHostname.includes(slug));

  return {
    validSubDomain,
    hostNamePrefix: hostNamePrefix,
  };
};
