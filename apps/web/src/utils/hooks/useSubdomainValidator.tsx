import { isEmpty } from "lodash";
import {
  IS_DEMO_NO_CODE,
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
  const urlHostname = window.location.hostname;
  let hostNamePrefix =
    urlHostname && !isEmpty(urlHostname) ? urlHostname.split(".")[0] : null;
  // let hostNamePrefix = "dev-pacific-cross-customer";  // for testing subdomain
  // let hostNamePrefix = "uat-oona-insurance-customer";  // for testing subdomain
  // let hostNamePrefox = "uat-manulife-customer";  // for testing subdomain
  if (IS_DEMO_NO_CODE) hostNamePrefix = "uat-oona-insurance-customer";

  const keyValue = Object.values(SUB_DOMAINS_SLUGS_CONFIG);
  const validSubDomain = keyValue.some((slug) => urlHostname.includes(slug));
  // const validSubDomain = true;   // for testing subdomain

  return {
    validSubDomain,
    hostNamePrefix,
  };
};
