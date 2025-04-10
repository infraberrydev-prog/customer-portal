import "./PermanentAddressInfo.scss";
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
import { useState, useEffect, useMemo } from "react";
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
import { iPermanentAddressForm } from "../AddressDetailsForm";
import { useMemberManagementStore } from "../../../../store";
import { shallow } from "zustand/shallow";
import { getSearchDropdownValueMapper } from "../../../../../../../utils/lib/common";
import { IonCheckbox } from "@ionic/react";
import { useMemberAddressStore } from "../useMemberAddressStore";

const PermanentAddressInfo = () => {
  const { watch, resetField } = useFormContext<iPermanentAddressForm>();
  const [isSameAsCurrentAddress, setIsSameAsCurrentAddress] = useState(false);
  const [memberDetails] = useMemberManagementStore(
    (store) => [store.memberDetails],
    shallow
  );

  const { street, province, city, barangay, zipCode } = useMemberAddressStore(
    (state) => ({
      street: state.street,
      province: state.province,
      city: state.city,
      barangay: state.barangay,
      zipCode: state.zipCode,
    }),
    shallow
  );

  useEffect(() => {
    if (isSameAsCurrentAddress) {
      resetField("permanentStreetAddress", {
        defaultValue: street,
      });
      resetField("permanentProvince", {
        defaultValue: getSearchDropdownValueMapper(
          province as iGenericLookUpObj
        ),
      });
      resetField("permanentMunicipality", {
        defaultValue: getSearchDropdownValueMapper(city as iGenericLookUpObj),
      });
      resetField("permanentBarangay", {
        defaultValue: getSearchDropdownValueMapper(
          barangay as iGenericLookUpObj
        ),
      });
      resetField("permanentZipCode", {
        defaultValue: zipCode,
      });
    }
  }, [isSameAsCurrentAddress]);

  const permanentStreetAddressField: MNFormInputProps = {
    label: "Street Address",
    name: "permanentStreetAddress",
    type: "text",
    showRequiredMarker: true,
    placeholder: "Enter Street Address",
    maxlength: 255,
    disabled: isSameAsCurrentAddress,
    rules: {
      required: "This field is required.",
      pattern: {
        value: /^(?!\s*$)(?!.*\s{2,})[A-Za-z0-9 ,.&#']{1,250}$/,
        message: "Invalid street address",
      },
    },
  };

  const watchProvinceField = watch("permanentProvince");
  const watchPermanentCity = watch("permanentMunicipality");

  const { data: respProvinces } = useQuery({
    queryKey: ["GET_PERMANENT_ALL_PROVINCES"],
    queryFn: async () => {
      const resp = await getProvinces({});
      return resp;
    },
    refetchOnWindowFocus: false,
  });

  const { data: respCityMunicipal, isFetching: isFetchingCityMunicipals } =
    useQuery({
      queryKey: ["GET_PERMANENT_CITY_MUNICIPALS", watchProvinceField],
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

  const { data: respBarangay, isFetching: isFetchingPermanentBarangay } =
    useQuery({
      queryKey: [
        "GET_PERMANENT_BARANGAYS",
        watchProvinceField,
        watchPermanentCity,
      ],
      queryFn: async () => {
        if (
          isEmpty(watchProvinceField) ||
          typeof watchProvinceField !== "object"
        ) {
          return null;
        }
        if (
          isEmpty(watchPermanentCity) ||
          typeof watchPermanentCity !== "object"
        ) {
          return null;
        }
        const resp = await getBarangays({
          cityMunicipalCode:
            typeof watchPermanentCity === "object" &&
            (watchPermanentCity as iFormSearchDropdownProps).value
              ? ((watchPermanentCity as iFormSearchDropdownProps)
                  .value as string)
              : (watchPermanentCity as iGenericLookUpObj).description,
        });
        return resp.data;
      },
      refetchOnWindowFocus: false,
    });

  const permanentProvinceField: MNFormSearchAutoCompleteProps = useMemo(() => {
    return {
      label: "Province",
      name: "permanentProvince",
      placeholder: "Province",
      showRequiredMarker: true,
      disabled: isSameAsCurrentAddress || isEmpty(respProvinces),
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
  }, [respProvinces, isSameAsCurrentAddress]);

  const permanentMunicipalityField: MNFormSelectInputProps = useMemo(() => {
    return {
      label: "Municipality / City",
      name: "permanentMunicipality",
      type: "text",
      placeholder: "Municipality / City",
      showRequiredMarker: true,
      disabled:
        isEmpty(respCityMunicipal) ||
        isFetchingCityMunicipals ||
        isSameAsCurrentAddress,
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
  }, [respCityMunicipal, isFetchingCityMunicipals, isSameAsCurrentAddress]);

  const watchPermanentBarangay = watch("permanentBarangay");

  const isEqualProv =
    watchProvinceField &&
    (watchProvinceField as iFormSearchDropdownProps).value ===
      (memberDetails?.permanentProvince as iGenericLookUpObj).code;

  console.log(
    "watchProvinceField ------------- CURRENT ------- ",
    watchProvinceField,
    watchPermanentCity,
    watchPermanentBarangay,
    memberDetails?.currentProvince,
    isEqualProv
  );

  useEffect(() => {
    if (!watchProvinceField || isEmpty(watchProvinceField) || !isEqualProv) {
      resetField("permanentMunicipality", {
        defaultValue: { key: "", label: "", value: "" },
      });
    }
  }, [respCityMunicipal, watchProvinceField]);

  useEffect(() => {
    if (isEmpty(watchProvinceField) || isEmpty(watchPermanentCity)) {
      resetField("permanentBarangay", {
        defaultValue: { key: "", label: "", value: "" },
      });
    }
  }, [respBarangay, watchProvinceField, watchPermanentCity]);

  console.log("respBarangay ---- ", respBarangay);

  const permanentBarangayField: MNFormSelectInputProps = useMemo(() => {
    return {
      label: "Barangay",
      name: "permanentBarangay",
      type: "text",
      placeholder: "Barangay",
      showRequiredMarker: true,
      disabled:
        isEmpty(respBarangay) ||
        isFetchingPermanentBarangay ||
        isEmpty((watchPermanentCity as iFormSearchDropdownProps).value) ||
        isEmpty(watchProvinceField) ||
        isSameAsCurrentAddress,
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
  }, [respBarangay, isFetchingPermanentBarangay, isSameAsCurrentAddress]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const charCode = event.key;
    // Check if the pressed key is not a number (0-9) or control keys (like Backspace)
    if (!/^[0-9]$/.test(charCode) && event.key !== "Backspace") {
      event.preventDefault();
    }
  };

  const permanentZipCodeField: MNFormInputProps = {
    label: "ZIP Code",
    name: "permanentZipCode",
    type: "text",
    placeholder: "Enter Zip code",
    disabled: isSameAsCurrentAddress,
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
    resetField("permanentStreetAddress", {
      defaultValue: memberDetails?.permanentStreetAddress,
    });
    resetField("permanentProvince", {
      defaultValue: getSearchDropdownValueMapper(
        memberDetails?.permanentProvince as iGenericLookUpObj
      ),
    });
    resetField("permanentMunicipality", {
      defaultValue: getSearchDropdownValueMapper(
        memberDetails?.permanentMunicipality as iGenericLookUpObj
      ),
    });
    resetField("permanentBarangay", {
      defaultValue: getSearchDropdownValueMapper(
        memberDetails?.permanentBarangay as iGenericLookUpObj
      ),
    });
    resetField("permanentZipCode", {
      defaultValue: memberDetails?.permanentZipCode,
    });
  }, []);

  const handleSetSameAddress = () => {
    setIsSameAsCurrentAddress((prev) => !prev);
  };

  return (
    <>
      <div className="mm-view-detals-header permanent-address">
        <div className="member-view-subtitle">Permanent Address</div>
        <div className="address-checkbox">
          <IonCheckbox
            className="mn-no-checkbox"
            checked={isSameAsCurrentAddress}
            onIonChange={handleSetSameAddress}
          />{" "}
          <span> Same as current address </span>
        </div>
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
            <MNFormSelectInput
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
    </>
  );
};

export default PermanentAddressInfo;
