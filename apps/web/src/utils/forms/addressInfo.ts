import { useMemo } from "react";
import { isEmpty } from "lodash";
import { CityMunicipal, Province } from "types/User/location";
import { MNFormInputProps } from "components/forms/MNFormInput/MNFormInput";
import { MNFormSearchAutoCompleteProps } from "components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import { MNFormSelectInputProps } from "components/forms/MNFormSelectInput/MNFormSelectInput";
import { DEFAULT_NUMBER_ONLY } from "utils/lib/validations";

export const AddressFormProps = ({
  provinces,
  cityMunicipals,
  barangays,
  isFetchingCityMunicipals,
  isFetchingBarangays,
}: {
  provinces: Province[];
  cityMunicipals: CityMunicipal[];
  barangays: CityMunicipal[];
  isFetchingCityMunicipals: boolean;
  isFetchingBarangays: boolean;
}) => {

  const currentProvinceField: MNFormSearchAutoCompleteProps = useMemo(() => {
    return {
      label: "Province",
      name: "currentProvince",
      placeholder: "Province",
      showRequiredMarker: true,
      disabled: !provinces?.length,
      hideArrows: true,
      rules: {
        required: "This field is required.",
      },
  
      selectOptions: (provinces || []).map((value) => ({
        value: value.code,
        key: value.code,
        label: value.name,
      })),
  
      onSearch: async (query: string) => {
        return new Promise((resolve) =>
          setTimeout(() => {
            const results = (provinces || [])
              .map((value) => ({
                value: value.code,
                key: value.code,
                label: value.name,
              }))
              .filter((item) =>
                item.label.toLowerCase().includes(query.toLowerCase())
              );
  
            resolve(results);
          }, 500)
        );
      },
    };
  }, [provinces]);

  return {

    // Street Address
    currentStreetAddressField: {
      label: "Street Address",
      name: "currentStreetAddress",
      type: "text",
      showRequiredMarker: true,
      placeholder: "Enter Street Address",
      maxlength: 250,
      rules: {
        required: "This field is required.",
        pattern: {
          value: /^(?!\s*$)(?!.*\s{2,}).{1,250}$/,
          message: "Invalid street address",
        },
      },
    } as MNFormInputProps,

    // Province (search & dropdown)
    currentProvinceField,

    // Municipality (dropdown)
    currentMunicipalityField: {
      label: "Municipality / City",
      name: "currentMunicipality",
      type: "text",
      placeholder: "Municipality / City",
      showRequiredMarker: true,
      disabled: isEmpty(cityMunicipals) || isFetchingCityMunicipals,
      selectOptions: (cityMunicipals || []).map((value) => ({
        value: value.code,
        key: value.code,
        label: value.name,
      })),
      rules: {
        required: "This field is required.",
      },
    } as MNFormSelectInputProps,

    // Barangay (dropdown)
    currentBarangayField: {
      label: "Barangay",
      name: "currentBarangay",
      type: "text",
      placeholder: "Barangay",
      showRequiredMarker: true,
      disabled:
        isEmpty(barangays) ||
        isFetchingBarangays ||
        isEmpty(cityMunicipals) ||
        isEmpty(provinces),
      selectOptions: (barangays || []).map((value) => ({
        value: value.code,
        key: value.code,
        label: value.name,
      })),
      rules: {
        required: "This field is required.",
      },
    } as MNFormSelectInputProps,

    // Zip Code
    currentZipCodeField: {
      label: "ZIP Code",
      name: "currentZipCode",
      type: "text",
      placeholder: "Enter Zip code",
      showOptionalMarker: true,
      maxlength: 4,
      rules: {
        pattern: {
          value: DEFAULT_NUMBER_ONLY,
          message: "Invalid ZIP code",
        },
      },
    } as MNFormInputProps,
  };
};
