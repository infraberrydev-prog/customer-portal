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
  provinces: Province[],
  cityMunicipals: CityMunicipal[],
  barangays: CityMunicipal[],
  isFetchingCityMunicipals: boolean,
  isFetchingBarangays: boolean,
}) => {
  return {
  // Current Address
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

    currentProvinceField: {
      label: "Province",
      name: "currentProvince",
      placeholder: "Province",
      showRequiredMarker: true,
      disabled: !provinces?.length,
      hideArrows: true,
      rules: {
        required: "This field is required.",
      },
      selectOptions: (provinces || []).map((province) => ({
        value: province.code,
        key: province.code,
        label: province.name,
      })),
      onSearch: async (query: string) => {
        return new Promise((resolve) =>
          setTimeout(() => {
            const results = (provinces || [])
              .map((value) => {
                return {
                  value: value.code,
                  key: value.code,
                  label: value.name,
                };
              })
              .filter((item: { label: string; }) =>
                item.label.toLowerCase().includes(query.toLowerCase())
              );
            resolve(results);
          }, 500)
        );
      },
    } as MNFormSearchAutoCompleteProps,

    currentMunicipalityField: {
      label: "Municipality / City",
      name: "currentMunicipality",
      type: "text",
      placeholder: "Municipality / City",
      showRequiredMarker: true,
      disabled: isEmpty(cityMunicipals) || isFetchingCityMunicipals,
      selectOptions: (cityMunicipals || []).map((value) => {
        return {
          value: value.code,
          key: value.code,
          label: value.name,
        };
      }),
      rules: {
        required: "This field is required.",
      },
    } as MNFormSelectInputProps,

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
      selectOptions: (barangays || []).map((value) => {
        return {
          value: value.code,
          key: value.code,
          label: value.name,
        };
      }),
      rules: {
        required: "This field is required.",
      },
    } as MNFormSelectInputProps,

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
  }
}