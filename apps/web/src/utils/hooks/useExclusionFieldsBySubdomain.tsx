import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import { iExclusionFields } from "types/Global/global";

// Default exclusions: Fields not listed here are considered "not excluded" (treated as false).
const defaultExclusion: iExclusionFields = {
  mobileNumber: true,
};

/**
 * Customize the excluded field for a specific subdomain.
 * - To override a default exclusion, explicitly set the field to false.
 * - To add a new exclusion, add it here as shown.
 * Example:
 * const aia: iExclusionFields = {
 *   motherMaidenName: true, // excluded
 *   mobileNumber: false,    // override default (now NOT excluded)
 * };
 */
const oona: iExclusionFields = {
  motherMaidenName: true,
  placeOfBirthCountry: true,
  placeOfBirthCity: true,
  placeOfBirthProvince: true,  
};

export const useExclusionFieldsBySubdomain = (): iExclusionFields | null => {
  const subdomains = useSubdomainStore();
  let exclusionsBySubdomain = {};
  if (subdomains.isOona) exclusionsBySubdomain = oona;
  // The default exclusions will be overwritten by the subdomain's exlusion fields
  return { ...defaultExclusion, ...exclusionsBySubdomain };
};
