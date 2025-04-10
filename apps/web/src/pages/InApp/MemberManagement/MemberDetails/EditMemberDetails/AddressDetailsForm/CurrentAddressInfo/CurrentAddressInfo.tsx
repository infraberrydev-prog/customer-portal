import { useFormContext } from "react-hook-form";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import "../AddressDetailsForm.scss";
import { useQuery } from "@tanstack/react-query";
import {
  getBarangays,
  getCityMunicipals,
  getProvinces,
} from "services/location";
import { useEffect, useMemo } from "react";
import MNFormSearchAutoComplete, {
  MNFormSearchAutoCompleteProps,
} from "components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import {
  MNFormSelectInput,
  MNFormSelectInputProps,
} from "components/forms/MNFormSelectInput/MNFormSelectInput";
import { isEmpty } from "lodash";
import { DEFAULT_NUMBER_ONLY } from "utils/lib/validations";
import {
  iFormSearchDropdownProps,
  iGenericLookUpObj,
} from "../../../../../../../types/Global/global";
import { iCurrentAddressForm } from "../AddressDetailsForm";
import { useMemberManagementStore } from "../../../../store";
import { shallow } from "zustand/shallow";
import { getSearchDropdownValueMapper } from "../../../../../../../utils/lib/common";
import { useMemberAddressStore } from "../useMemberAddressStore";

const CurrentAddressInfo = () => {
  const { watch, resetField } = useFormContext<iCurrentAddressForm>();
  const [memberDetails] = useMemberManagementStore(
    (store) => [store.memberDetails],
    shallow
  );

  const { setStreet, setProvince, setCity, setBarangay, setZipCode } =
    useMemberAddressStore(
      (state) => ({
        setStreet: state.setStreet,
        setProvince: state.setProvince,
        setCity: state.setCity,
        setBarangay: state.setBarangay,
        setZipCode: state.setZipCode,
      }),
      shallow
    );

  const currentStreetAddress = watch("currentStreetAddress");
  const watchProvinceField = watch("currentProvince");
  const watchCurrentCity = watch("currentMunicipality");
  const currentBarangay = watch("currentBarangay");
  const currentZipCode = watch("currentZipCode");

  useEffect(() => {
    setStreet(currentStreetAddress || "");

    const mappedProvince: iGenericLookUpObj<string> = {
      code: String(
        (watchProvinceField as iFormSearchDropdownProps)?.value || ""
      ),
      description:
        (watchProvinceField as iFormSearchDropdownProps)?.label || "",
    };
    setProvince(mappedProvince);

    const currentCity = watch("currentMunicipality");
    const mappedCity: iGenericLookUpObj<string> = {
      code: String((currentCity as iFormSearchDropdownProps)?.value || ""),
      description: (currentCity as iFormSearchDropdownProps)?.label || "",
    };
    setCity(mappedCity);

    const mappedBarangay: iGenericLookUpObj<string> = {
      code: String((currentBarangay as iFormSearchDropdownProps)?.value || ""),
      description: (currentBarangay as iFormSearchDropdownProps)?.label || "",
    };
    setBarangay(mappedBarangay);

    setZipCode(currentZipCode || "");
  }, [
    currentStreetAddress,
    watchProvinceField,
    watchCurrentCity,
    currentBarangay,
    currentZipCode,
  ]);

  const currentStreetAddressField: MNFormInputProps = {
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
  };

  const { data: respProvinces } = useQuery({
    queryKey: ["GET_CURRENT_ALL_PROVINCES"],
    queryFn: async () => {
      const resp = await getProvinces({});
      return resp;
    },
    refetchOnWindowFocus: false,
  });

  const { data: respCityMunicipal, isFetching: isFetchingCityMunicipals } =
    useQuery({
      queryKey: ["GET_CURRENT_CITY_MUNICIPALS", watchProvinceField],
      queryFn: async () => {
        if (
          isEmpty(watchProvinceField) ||
          typeof watchProvinceField !== "object"
        ) {
          return null;
        }
        const resp = await getCityMunicipals({
          provinceCode:
            typeof watchProvinceField === "object" &&
            (watchProvinceField as iFormSearchDropdownProps).value
              ? ((watchProvinceField as iFormSearchDropdownProps)
                  .value as string)
              : (watchProvinceField as iGenericLookUpObj).description,
        });
        return resp.data;
      },
      refetchOnWindowFocus: false,
    });

  const { data: respBarangay, isFetching: isFetchingCurrentBarangay } =
    useQuery({
      queryKey: ["GET_CURRENT_BARANGAYS", watchProvinceField, watchCurrentCity],
      queryFn: async () => {
        if (
          isEmpty(watchProvinceField) ||
          typeof watchProvinceField !== "object"
        ) {
          return null;
        }
        if (isEmpty(watchCurrentCity) || typeof watchCurrentCity !== "object") {
          return null;
        }
        const resp = await getBarangays({
          cityMunicipalCode:
            typeof watchCurrentCity === "object" &&
            (watchCurrentCity as iFormSearchDropdownProps).value
              ? ((watchCurrentCity as iFormSearchDropdownProps).value as string)
              : (watchCurrentCity as iGenericLookUpObj).description,
        });
        return resp.data;
      },
      refetchOnWindowFocus: false,
    });

  const currentProvinceField: MNFormSearchAutoCompleteProps = useMemo(() => {
    return {
      label: "Province",
      name: "currentProvince",
      placeholder: "Province",
      showRequiredMarker: true,
      disabled: isEmpty(respProvinces),
      hideArrows: true,
      rules: {
        required: "This field is required.",
      },
      selectOptions: (respProvinces?.data || []).map((value) => {
        return {
          value: value.code,
          key: value.code,
          label: value.name,
        };
      }),
      onSearch: async (query: string) => {
        return new Promise((resolve) =>
          setTimeout(() => {
            const results = (respProvinces?.data || [])
              .map((value) => {
                return {
                  value: value.code,
                  key: value.code,
                  label: value.name,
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
  }, [respProvinces]);

  const currentMunicipalityField: MNFormSelectInputProps = useMemo(() => {
    return {
      label: "Municipality / City",
      name: "currentMunicipality",
      type: "text",
      placeholder: "Municipality / City",
      showRequiredMarker: true,
      disabled: isEmpty(respCityMunicipal) || isFetchingCityMunicipals,
      selectOptions: (respCityMunicipal || []).map((value) => {
        return {
          value: value.code,
          key: value.code,
          label: value.name,
        };
      }),
      rules: {
        required: "This field is required.",
      },
    };
  }, [respCityMunicipal, isFetchingCityMunicipals]);

  const isEqualProv =
    watchProvinceField &&
    (watchProvinceField as iFormSearchDropdownProps).value ===
      (memberDetails?.currentProvince as iGenericLookUpObj).code;
  console.log(
    "watchProvinceField ------------- CURRENT ------- ",
    watchProvinceField,
    watchCurrentCity,
    currentBarangay,
    memberDetails?.currentProvince,
    isEqualProv
  );

  useEffect(() => {
    if (!watchProvinceField || isEmpty(watchProvinceField) || !isEqualProv) {
      resetField("currentMunicipality", {
        defaultValue: { key: "", label: "", value: "" },
      });
    }
  }, [respCityMunicipal, watchProvinceField, memberDetails]);

  useEffect(() => {
    if (isEmpty(watchProvinceField) || isEmpty(watchCurrentCity)) {
      resetField("currentBarangay", {
        defaultValue: { key: "", label: "", value: "" },
      });
    }
  }, [respBarangay, watchProvinceField, watchCurrentCity]);

  const currentBarangayField: MNFormSelectInputProps = useMemo(() => {
    return {
      label: "Barangay",
      name: "currentBarangay",
      type: "text",
      placeholder: "Barangay",
      showRequiredMarker: true,
      disabled:
        isEmpty(respBarangay) ||
        isFetchingCurrentBarangay ||
        isEmpty((watchCurrentCity as iFormSearchDropdownProps).value) ||
        isEmpty(watchProvinceField),
      selectOptions: (respBarangay || []).map((value) => {
        return {
          value: value.code,
          key: value.code,
          label: value.name,
        };
      }),
      rules: {
        required: "This field is required.",
      },
    };
  }, [
    respBarangay,
    isFetchingCurrentBarangay,
    watchCurrentCity,
    watchProvinceField,
  ]);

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

  useEffect(() => {
    resetField("currentStreetAddress", {
      defaultValue: memberDetails?.currentStreetAddress,
    });
    resetField("currentProvince", {
      defaultValue: getSearchDropdownValueMapper(
        memberDetails?.currentProvince as iGenericLookUpObj
      ),
    });
    resetField("currentMunicipality", {
      defaultValue: getSearchDropdownValueMapper(
        memberDetails?.currentMunicipality as iGenericLookUpObj
      ),
    });
    resetField("currentBarangay", {
      defaultValue: getSearchDropdownValueMapper(
        memberDetails?.currentBarangay as iGenericLookUpObj
      ),
    });
    resetField("currentZipCode", {
      defaultValue: memberDetails?.currentZipCode,
    });
  }, []);

  return (
    <>
      <div className="mm-view-detals-header">
        <div className="member-view-subtitle">Current Address</div>
      </div>

      <div className="mm-view-details-content-row">
        <div className="mm-view-details-content cols-4">
          <MNFormInput className="mi-inputs" {...currentStreetAddressField} />
        </div>
        <div className="mm-view-details-content cols-4">
          <MNFormSearchAutoComplete {...currentProvinceField} />
        </div>
        <div className="mm-view-details-content cols-4">
          <MNFormSelectInput {...currentMunicipalityField} />
        </div>
        <div className="mm-view-details-content cols-4">
          <MNFormSelectInput className="mi-inputs" {...currentBarangayField} />
        </div>
      </div>
      <div className="mm-view-details-content-row">
        <div className="mm-view-details-content cols-4">
          <MNFormInput
            className="mi-inputs"
            {...currentZipCodeField}
            onKeyDown={handleKeyDown}
          />
        </div>
        <div className="mm-view-details-content cols-4" />
        <div className="mm-view-details-content cols-4" />
        <div className="mm-view-details-content cols-4" />
      </div>
    </>
  );
};

export default CurrentAddressInfo;
