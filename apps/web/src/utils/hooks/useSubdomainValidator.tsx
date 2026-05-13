import { isEmpty } from "lodash";
import {
  DEBUG_SUBDOMAIN,
  PAYORS,
  PROVIDERS,
} from "types/Global/constants";

interface SubdomainValidatorReturn {
  validSubDomain: boolean;
  hostNamePrefix: string | null;
  showsPayor: boolean;
  showsProvider: boolean;
}

export const useSubdomainValidator = (): SubdomainValidatorReturn => {
  const urlHostname = DEBUG_SUBDOMAIN
    ? DEBUG_SUBDOMAIN
    : window.location.hostname;
  const hostNamePrefix =
    urlHostname && !isEmpty(urlHostname) ? urlHostname.split(".")[0] : null;

  const payorSlugs = Object.keys(PAYORS);
  const providerSlugs = Object.keys(PROVIDERS);

  const showsPayor = !!hostNamePrefix &&
    payorSlugs.some((slug) => hostNamePrefix.includes(slug));

  const showsProvider = !!hostNamePrefix &&
    providerSlugs.some((slug) => hostNamePrefix.includes(slug));

  const validSubDomain =
    DEBUG_SUBDOMAIN
      ? true
      : showsPayor || showsProvider;
  
  return {
    validSubDomain,
    hostNamePrefix: hostNamePrefix,
    showsPayor,
    showsProvider,
  };
};
