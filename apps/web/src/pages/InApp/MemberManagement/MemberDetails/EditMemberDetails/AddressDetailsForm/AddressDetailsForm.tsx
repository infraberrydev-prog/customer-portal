import { useFormContext } from "react-hook-form";
import "./AddressDetailsForm.scss";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import {
  MNFormSelectInput,
  MNFormSelectInputProps,
} from "components/forms/MNFormSelectInput/MNFormSelectInput";
import { useEffect, useMemo } from "react";
import MNFormSearchAutoComplete, {
  MNFormSearchAutoCompleteProps,
} from "components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import { find, isEmpty } from "lodash";
import useLocationProvider from "src/providers/useLocationProvider";
import { useLocationStore } from "stores/global/location";
import { iStaticOptions } from "types/Global/constants";
import { Province } from "types/User/location";
import { shallow } from "zustand/shallow";
import { DEFAULT_NUMBER_ONLY } from "utils/lib/validations";

export interface iEmployeeAddressForm {
  currentStreetAddress: string;
  currentProvince: string;
  currentMunicipality: string;
  currentBarangay: string;
  currentZipCode?: string;
  permanentStreetAddress: string;
  permanentProvince: string;
  permanentMunicipality: string;
  permanentBarangay: string;
  permanentZipCode?: string;
}

const AddressDetailsForm = () => {
  const { watch, resetField } = useFormContext<iEmployeeAddressForm>();

  const currentStreetAddressField: MNFormInputProps = {
    label: "Street Address",
    name: "currentStreetAddress",
    type: "text",
    showRequiredMarker: true,
    placeholder: "Enter Street Address",
    rules: {
      required: "This field is required.",
    },
  };

  const watchProvinceField = watch("currentProvince");

  useLocationProvider();
  const [provinces] = useLocationStore((store) => [store.provinces], shallow);

  const currentProvinceField: MNFormSearchAutoCompleteProps = useMemo(() => {
    return {
      label: "Province",
      name: "currentProvince",
      placeholder: "Province",
      showRequiredMarker: true,
      hideArrows: true,
      rules: {
        required: "This field is required.",
      },
      selectOptions: (provinces || []).map((value) => {
        return {
          value: value.provinceCode,
          key: value.provinceCode,
          label: value.provinceName,
        };
      }),
      onSearch: async (query: string) => {
        return new Promise((resolve) =>
          setTimeout(() => {
            const results = (provinces || [])
              .map((value) => {
                return {
                  value: value.provinceCode,
                  key: value.provinceCode,
                  label: value.provinceName,
                };
              })
              .filter((item) =>
                item.label.toLowerCase().includes(query.toLowerCase())
              );
            resolve(results);
          }, 500)
        );
      },
    };
  }, [provinces]);

  const selectedFilteredProvince = useMemo(() => {
    if (typeof watchProvinceField === "object") {
      const selectedProvince = watchProvinceField as iStaticOptions;
      return find(provinces, (value: Province) => {
        return value.provinceCode === selectedProvince.value;
      });
    } else {
      return null;
    }
  }, [watchProvinceField]);

  useEffect(() => {
    resetField("currentMunicipality");
  }, [selectedFilteredProvince]);

  const currentMunicipalityField: MNFormSelectInputProps = useMemo(() => {
    return {
      label: "Municipality / City",
      name: "currentMunicipality",
      type: "text",
      placeholder: "Municipality / City",
      showRequiredMarker: true,
      disabled: isEmpty(selectedFilteredProvince),
      selectOptions: (selectedFilteredProvince?.cityMunicipal || []).map(
        (value) => {
          return {
            value: value.cityMunicipalCode,
            key: value.cityMunicipalCode,
            label: value.cityMunicipalName,
          };
        }
      ),
      rules: {
        required: "This field is required.",
      },
    };
  }, [selectedFilteredProvince]);

  const currentBarangayField: MNFormInputProps = {
    label: "Barangay",
    name: "currentBarangay",
    type: "text",
    placeholder: "Barangay",
    rules: {
      required: "This field is required.",
    },
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const charCode = event.key;
    // Check if the pressed key is not a number (0-9) or control keys (like Backspace)
    if (!/^[0-9]$/.test(charCode) && event.key !== "Backspace") {
      event.preventDefault();
    }
  };

  const currentZipCodeField: MNFormInputProps = {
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
  };

  const permanentStreetAddressField: MNFormInputProps = {
    label: "Street Address",
    name: "permanentStreetAddress",
    type: "text",
    showRequiredMarker: true,
    placeholder: "Enter Street Address",
    rules: {
      required: "This field is required.",
    },
  };

  const watchPermanentProvinceField = watch("permanentProvince");

  const permanentProvinceField: MNFormSearchAutoCompleteProps = useMemo(() => {
    return {
      label: "Province",
      name: "permanentProvince",
      placeholder: "Province",
      showRequiredMarker: true,
      hideArrows: true,
      rules: {
        required: "This field is required.",
      },
      selectOptions: (provinces || []).map((value) => {
        return {
          value: value.provinceCode,
          key: value.provinceCode,
          label: value.provinceName,
        };
      }),
      onSearch: async (query: string) => {
        return new Promise((resolve) =>
          setTimeout(() => {
            const results = (provinces || [])
              .map((value) => {
                return {
                  value: value.provinceCode,
                  key: value.provinceCode,
                  label: value.provinceName,
                };
              })
              .filter((item) =>
                item.label.toLowerCase().includes(query.toLowerCase())
              );
            resolve(results);
          }, 500)
        );
      },
    };
  }, [provinces]);

  const selectedPermanentFilteredProvince = useMemo(() => {
    if (typeof watchPermanentProvinceField === "object") {
      const selectedProvince = watchPermanentProvinceField as iStaticOptions;
      return find(provinces, (value: Province) => {
        return value.provinceCode === selectedProvince.value;
      });
    } else {
      return null;
    }
  }, [watchPermanentProvinceField]);

  useEffect(() => {
    resetField("permanentMunicipality");
  }, [selectedPermanentFilteredProvince]);

  const permanentMunicipalityField: MNFormSelectInputProps = useMemo(() => {
    return {
      label: "Municipality / City",
      name: "permanentMunicipality",
      type: "text",
      placeholder: "Municipality / City",
      showRequiredMarker: true,
      disabled: isEmpty(selectedFilteredProvince),
      selectOptions: (selectedFilteredProvince?.cityMunicipal || []).map(
        (value) => {
          return {
            value: value.cityMunicipalCode,
            key: value.cityMunicipalCode,
            label: value.cityMunicipalName,
          };
        }
      ),
      rules: {
        required: "This field is required.",
      },
    };
  }, [selectedFilteredProvince]);

  const permanentBarangayField: MNFormInputProps = {
    label: "Barangay",
    name: "permanentBarangay",
    type: "text",
    placeholder: "Barangay",
    rules: {
      required: "This field is required.",
    },
  };

  const permanentZipCodeField: MNFormInputProps = {
    label: "ZIP Code",
    name: "latestZipCode",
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
  };

  return (
    <div className="mm-view-details">
      <div className="mm-view-detals-header">
        <div className="member-view-subtitle">Current Address</div>
      </div>

      <div className="mm-view-details-content-row">
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormInput
              className="mi-middle-name-inputs"
              {...currentStreetAddressField}
            />
          </div>
        </div>
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormSearchAutoComplete {...currentProvinceField} />
          </div>
        </div>
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormSelectInput {...currentMunicipalityField} />
          </div>
        </div>
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormInput
              className="mi-middle-name-inputs"
              {...currentBarangayField}
            />
          </div>
        </div>
      </div>
      <div className="mm-view-details-content-row">
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormInput {...currentZipCodeField} onKeyDown={handleKeyDown} />
          </div>
        </div>
        <div className="mm-view-details-content cols-4" />
        <div className="mm-view-details-content cols-4" />
        <div className="mm-view-details-content cols-4" />
      </div>

      <div className="mm-view-detals-header">
        <div className="member-view-subtitle">Permanent Address</div>
      </div>

      <div className="mm-view-details-content-row">
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormInput
              className="mi-middle-name-inputs"
              {...permanentStreetAddressField}
            />
          </div>
        </div>
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormSearchAutoComplete {...permanentProvinceField} />
          </div>
        </div>
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormSelectInput {...permanentMunicipalityField} />
          </div>
        </div>
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormInput
              className="mi-middle-name-inputs"
              {...permanentBarangayField}
            />
          </div>
        </div>
      </div>
      <div className="mm-view-details-content-row">
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormInput {...permanentZipCodeField} onKeyDown={handleKeyDown} />
          </div>
        </div>
        <div className="mm-view-details-content cols-4" />
        <div className="mm-view-details-content cols-4" />
        <div className="mm-view-details-content cols-4" />
      </div>
    </div>
  );
};

export default AddressDetailsForm;
