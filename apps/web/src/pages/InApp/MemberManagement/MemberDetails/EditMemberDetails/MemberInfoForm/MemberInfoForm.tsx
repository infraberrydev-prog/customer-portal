import { IonLabel, IonImg } from "@ionic/react";
import { useQuery } from "@tanstack/react-query";
import isEmpty from "lodash/isEmpty";
import "./MemberInfoForm.scss";
import { useMemberManagementStore } from "../../../store";
import { UserIcon } from "assets/index";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import {
  MNFormSelectInput,
  MNFormSelectInputProps,
} from "components/forms/MNFormSelectInput/MNFormSelectInput";
import {
  MNFormDateInput,
  MNFormDateInputProps,
} from "components/forms/MNFormDateInput/MNFormDateInput";
import dayjs from "dayjs";
import {
  DEFAULT_DATE_FORMAT,
  DEFAULT_MAX,
  DEFAULT_MIN_MAX,
  DEFAULT_PATTERN,
  getMaxLengthValidationMsg,
  getMinLengthValidationMsg,
  SUFFIX_EXTN_PATTERN,
} from "utils/lib/validations";
import MNFormSearchAutoComplete, {
  MNFormSearchAutoCompleteProps,
} from "components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import { useEffect, useMemo } from "react";

import {
  CIVIL_STATUS_CONFIG,
  NATIONALITY_CONFIG,
  GENDER_CONFIG,
  MEMBER_STATUS_CONFIG,
} from "types/Global/constants";
import { getSearchDropdownValueMapper } from "utils/lib/common";
import { useFormContext } from "react-hook-form";
import {
  getCityMunicipals,
  getCountries,
  getProvinces,
} from "../../../../../../services/location";
import {
  iFormSearchDropdownProps,
  iGenericLookUpObj,
} from "../../../../../../types/Global/global";
import { shallow } from "zustand/shallow";
import { startCase } from "lodash";
import {
  DEFAULT_COUNTRY_CODE,
  DEFAULT_OVERSEAS_OPTION,
  formatCardNumber,
} from "utils/global";
import { parsedNoValueField } from "../../../../../../components/forms/MNFormInput/util";

export interface iMemberInfoForm {
  firstName: string;
  lastName: string;
  middleName?: string;
  mothersMaidenName: string;
  extensionName?: string;
  civilStatus: iGenericLookUpObj | iFormSearchDropdownProps | string;
  nationality: iGenericLookUpObj | iFormSearchDropdownProps | string;
  gender: iGenericLookUpObj | iFormSearchDropdownProps | string;
  placeOfBirthCountry: iGenericLookUpObj | iFormSearchDropdownProps | string;
  placeOfBirthProvince: iGenericLookUpObj | iFormSearchDropdownProps | string;
  placeOfBirthMunicipality:
    | iGenericLookUpObj
    | iFormSearchDropdownProps
    | string;
  personalEmailAddress: string;
  personalMobileNumber: string;
  dateOfBirth: string;
}

const MemberInfoForm = () => {
  const [memberDetails] = useMemberManagementStore(
    (store) => [store.memberDetails],
    shallow
  );
  const { watch, resetField, setValue } = useFormContext<iMemberInfoForm>();

  const selectedCountry = watch(
    "placeOfBirthCountry"
  ) as iFormSearchDropdownProps;
  const watchProvinceField = watch("placeOfBirthProvince");

  const { data: respCountries } = useQuery({
    queryKey: ["GET_COUNTRIES"],
    queryFn: async () => {
      const resp = await getCountries({});
      return resp;
    },
    refetchOnWindowFocus: false,
  });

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
        if (isEmpty(watchProvinceField)) {
          return null;
        }
        const resp = await getCityMunicipals({
          provinceCode:
            typeof watchProvinceField === "object" &&
            (watchProvinceField as iFormSearchDropdownProps).value
              ? ((watchProvinceField as iFormSearchDropdownProps)
                  .value as string)
              : ((watchProvinceField as iGenericLookUpObj).code as string),
        });
        return resp.data;
      },
      refetchOnWindowFocus: false,
    });

  const firstNameField: MNFormInputProps = {
    label: "First Name",
    name: "firstName",
    type: "text",
    showRequiredMarker: true,
    placeholder: "Enter First Name",
    maxlength: DEFAULT_MAX,
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      ...DEFAULT_PATTERN("first name"),
    },
  };

  const middleNameField: MNFormInputProps = {
    label: "Middle Name",
    name: "middleName",
    type: "text",
    showRequiredMarker: true,
    maxlength: DEFAULT_MAX,
    placeholder: "Enter Middle Name",
    noInputChck: true,
    noInputChckDescription: "No middle name",
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      ...DEFAULT_PATTERN("middle name"),
    },
  };

  const lastNameField: MNFormInputProps = {
    label: "Last Name",
    name: "lastName",
    type: "text",
    showRequiredMarker: true,
    placeholder: "Enter Last Name",
    maxlength: DEFAULT_MAX,
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      ...DEFAULT_PATTERN("last name"),
    },
  };

  const extensionNameField: MNFormInputProps = {
    label: "Extension / Suffix",
    name: "extensionName",
    type: "text",
    showOptionalMarker: true,
    placeholder: "Jr., Sr., I, II, III, etc.",
    maxlength: 3,
    rules: {
      maxLength: {
        value: 3,
        message: getMaxLengthValidationMsg(3),
      },
      minLength: {
        value: 1,
        message: getMinLengthValidationMsg(1),
      },
      ...SUFFIX_EXTN_PATTERN("Extension / Suffix"),
    },
  };

  const personalEmailField: MNFormInputProps = {
    label: "Personal Email Address",
    name: "personalEmailAddress",
    type: "email",
    placeholder: "email@domain.com",
    showRequiredMarker: true,
    maxlength: DEFAULT_MAX,
    disabled: true,
    onKeyDown: (event: React.KeyboardEvent) => {
      const charCode = event.key;
      if (
        charCode === "Backspace" ||
        charCode === "Delete" ||
        charCode === "ArrowLeft" ||
        charCode === "ArrowRight" ||
        charCode === "Tab"
      ) {
        return;
      }

      if (event.key === " ") {
        event.preventDefault();
      }
    },
  };

  const personalMobileNumberField: MNFormInputProps = {
    label: "Personal Mobile Number",
    name: "personalMobileNumber",
    showRequiredMarker: true,
    type: "tel",
    disabled: true,
  };

  const genderField: MNFormSelectInputProps = {
    label: "Gender",
    name: "gender",
    type: "text",
    placeholder: "Select gender",
    showRequiredMarker: true,
    selectOptions: Object.entries(GENDER_CONFIG).map(([key, value]) => {
      return {
        value: value.id,
        key: key,
        label: value.name,
      };
    }),
    rules: {
      required: "Please select a gender",
    },
  };

  const max21yrsOldDate = dayjs()
    .subtract(18, "year")
    .format(DEFAULT_DATE_FORMAT);

  const dateOfBirthField: MNFormDateInputProps = {
    label: "Date of Birth",
    name: "dateOfBirth",
    title: "Date of Birth",
    presentation: "date",
    max: max21yrsOldDate,
    rules: {
      required: "This field is required.",
    },
    showRequiredMarker: true,
  };

  const mothersNameField: MNFormInputProps = {
    label: "Mother's Maiden Name",
    name: "mothersMaidenName",
    type: "text",
    disabled: true,
    showRequiredMarker: true,
    placeholder: "Mother's Maiden Name",
  };

  const civilStatusField: MNFormSelectInputProps = {
    label: "Civil Status",
    name: "civilStatus",
    type: "text",
    placeholder: "Select civil status",
    showRequiredMarker: true,
    selectOptions: Object.entries(CIVIL_STATUS_CONFIG).map(([key, value]) => {
      return {
        value: value.id,
        key: key,
        label: value.name,
      };
    }),
    rules: {
      required: "Please select a civil status",
    },
  };

  const nationalityField: MNFormSelectInputProps = {
    label: "Nationality Field",
    name: "nationality",
    type: "text",
    placeholder: "Nationality Field",
    showRequiredMarker: true,
    selectOptions: Object.entries(NATIONALITY_CONFIG).map(([key, value]) => {
      return {
        value: value.id,
        key: key,
        label: value.name,
      };
    }),
    rules: {
      required: "his field is required.",
    },
  };

  const placeOfBirthCountryField: MNFormSearchAutoCompleteProps =
    useMemo(() => {
      return {
        label: "Place of Birth - Country",
        name: "placeOfBirthCountry",
        placeholder: "Country",
        showRequiredMarker: true,
        hideArrows: true,
        rules: {
          required: "This field is required.",
        },
        selectOptions: (respCountries?.data || []).map((value) => {
          return {
            value: value.code,
            key: value.code,
            label: value.name,
          };
        }),
        onSearch: async (query: string) => {
          return new Promise((resolve) =>
            setTimeout(() => {
              const results = (respCountries?.data || [])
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
    }, [respCountries]);

  const placeOfBirthProvinceField: MNFormSearchAutoCompleteProps =
    useMemo(() => {
      return {
        label: "Place of Birth - Province",
        name: "placeOfBirthProvince",
        placeholder: "Province",
        showRequiredMarker: true,
        hideArrows: true,
        rules: {
          required: "This field is required.",
        },
        disabled:
          isEmpty(selectedCountry) ||
          selectedCountry.value !== DEFAULT_COUNTRY_CODE,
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
    }, [respProvinces, selectedCountry]);

  const placeOfBirthMunicipalityField: MNFormSelectInputProps = useMemo(() => {
    return {
      label: "Place of Birth - Municipality / City",
      name: "placeOfBirthMunicipality",
      type: "text",
      placeholder: "Municipality / City",
      showRequiredMarker: true,
      disabled:
        isEmpty(respCityMunicipal) ||
        isFetchingCityMunicipals ||
        isEmpty(selectedCountry) ||
        selectedCountry.value !== DEFAULT_COUNTRY_CODE,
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
  }, [respCityMunicipal, isFetchingCityMunicipals, selectedCountry]);

  const accountStatus = memberDetails?.status;

  useEffect(() => {
    resetField("firstName", { defaultValue: memberDetails?.firstName });
    resetField("extensionName", { defaultValue: memberDetails?.extensionName });
    resetField("lastName", { defaultValue: memberDetails?.lastName });
    resetField("middleName", {
      defaultValue: parsedNoValueField(memberDetails?.middleName ?? ""),
    });
    resetField("civilStatus", {
      defaultValue: getSearchDropdownValueMapper(
        memberDetails?.civilStatus as iGenericLookUpObj
      ),
    });
    resetField("personalEmailAddress", {
      defaultValue: memberDetails?.personalEmailAddress,
    });
    resetField("personalMobileNumber", {
      defaultValue: memberDetails?.personalMobileNumber,
    });
    resetField("dateOfBirth", {
      defaultValue: memberDetails?.dateOfBirth,
    });
    resetField("placeOfBirthCountry", {
      defaultValue: getSearchDropdownValueMapper(
        memberDetails?.placeOfBirthCountry as iGenericLookUpObj
      ),
    });

    resetField("placeOfBirthProvince", {
      defaultValue: getSearchDropdownValueMapper(
        memberDetails?.placeOfBirthProvince as iGenericLookUpObj
      ),
    });
    resetField("gender", {
      defaultValue: getSearchDropdownValueMapper(
        memberDetails?.gender as iGenericLookUpObj
      ),
    });
    resetField("mothersMaidenName", {
      defaultValue: memberDetails?.mothersMaidenName ?? "",
    });
    resetField("nationality", {
      defaultValue: getSearchDropdownValueMapper(
        memberDetails?.nationality as iGenericLookUpObj
      ),
    });
  }, []);

  console.log(
    "watchProvinceField --- MemberInfo ---- POB --- ",
    watchProvinceField
  );

  useEffect(() => {
    resetField("placeOfBirthMunicipality", {
      defaultValue: getSearchDropdownValueMapper(
        memberDetails?.placeOfBirthMunicipality as iGenericLookUpObj
      ),
    });
  }, [respCityMunicipal]);

  useEffect(() => {
    const currentCountry =
      memberDetails?.placeOfBirthCountry as iGenericLookUpObj;
    if (selectedCountry && selectedCountry.value !== currentCountry.code) {
      if (selectedCountry.value !== DEFAULT_COUNTRY_CODE) {
        setValue("placeOfBirthProvince", DEFAULT_OVERSEAS_OPTION);
        setValue("placeOfBirthMunicipality", DEFAULT_OVERSEAS_OPTION);
      } else {
        setValue("placeOfBirthProvince", "");
        setValue("placeOfBirthMunicipality", "");
      }
    } else if (isEmpty(selectedCountry)) {
      setValue("placeOfBirthProvince", "");
      setValue("placeOfBirthMunicipality", "");
    } else {
      resetField("placeOfBirthProvince");
      resetField("placeOfBirthMunicipality");
    }
  }, [selectedCountry]);

  return (
    <div className="mm-view-details">
      <div className="mm-details-profile-headline">
        {memberDetails && memberDetails.memberPhoto ? (
          <IonImg src={memberDetails.memberPhoto} class="id-photo" />
        ) : (
          <UserIcon />
        )}
        <div className="mm-details-profile-photo-content">
          <div className="mm-details-profile-id-content">
            <div className="id-name">
              <span className="id-name-label">{`${memberDetails?.firstName} ${memberDetails?.middleName} ${memberDetails?.lastName}`}</span>{" "}
              <span>
                <IonLabel
                  className={`mn-status-container ${accountStatus?.toLowerCase()}`}
                >
                  {startCase(accountStatus)}
                </IonLabel>
              </span>
            </div>
            <div className="id-num-label">Mediflex ID:</div>
            <div className="id-num-value">
              {accountStatus === MEMBER_STATUS_CONFIG.A.name &&
              memberDetails?.cardInfo
                ? formatCardNumber(memberDetails?.cardInfo.cardNumber)
                : "-"}
            </div>
          </div>
        </div>
      </div>
      <div className="mm-view-detals-header">
        <div className="member-view-subtitle">Member Information</div>
      </div>

      <div className="mm-form-container">
        <div className="mm-view-details-content-row">
          <div className="mm-view-details-content cols-4">
            <MNFormInput className="mi-inputs" {...firstNameField} />
          </div>
          <div className="mm-view-details-content cols-4">
            <MNFormInput className="mi-inputs" {...middleNameField} />
          </div>
          <div className="mm-view-details-content cols-4">
            <MNFormInput className="mi-inputs" {...lastNameField} />
          </div>
          <div className="mm-view-details-content cols-4">
            <MNFormInput className="mi-inputs" {...extensionNameField} />
          </div>
        </div>

        <div className="mm-view-details-content-row">
          <div className="mm-view-details-content cols-4">
            <div className="mn-flex">
              <MNFormInput className="mi-inputs" {...personalEmailField} />
            </div>
          </div>
          <div className="mm-view-details-content cols-4">
            <div className="mn-flex">
              <MNFormInput
                className="mi-inputs"
                {...personalMobileNumberField}
              />
            </div>
          </div>
          <div className="mm-view-details-content cols-4">
            <MNFormSelectInput className="mi-gender-inputs" {...genderField} />
          </div>
          <div className="mm-view-details-content cols-4">
            <MNFormDateInput {...dateOfBirthField} isFormComponent />
          </div>
        </div>

        <div className="mm-view-details-content-row">
          <div className="mm-view-details-content cols-4">
            <MNFormInput className="mi-inputs" {...mothersNameField} />
          </div>
          <div className="mm-view-details-content cols-4">
            <MNFormSelectInput className="mi-inputs" {...civilStatusField} />
          </div>
          <div className="mm-view-details-content cols-4">
            <MNFormSelectInput className="mi-inputs" {...nationalityField} />
          </div>
          <div className="mm-view-details-content cols-4" />
        </div>
        <div className="mm-view-details-content-row">
          <div className="mm-view-details-content cols-4">
            <MNFormSearchAutoComplete {...placeOfBirthCountryField} />
          </div>
          <div className="mm-view-details-content cols-4">
            <MNFormSearchAutoComplete {...placeOfBirthProvinceField} />
          </div>
          <div className="mm-view-details-content cols-4">
            <MNFormSelectInput {...placeOfBirthMunicipalityField} />
          </div>
          <div className="mm-view-details-content cols-4" />
        </div>
      </div>
    </div>
  );
};

export default MemberInfoForm;
