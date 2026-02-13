import { isEmpty } from "lodash";
import { iFormSearchDropdownProps, iGenericLookUpObj } from "types/Global/global";
import { CityMunicipal, Province } from "types/User/location";
import { MNFormDateInputV2Props } from "components/forms/MNFormDateInputV2/MNFormDateInputV2";
import { MNFormInputProps } from "components/forms/MNFormInput/MNFormInput";
import { MNFormSearchAutoCompleteProps } from "components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import { MNFormSelectInputProps } from "components/forms/MNFormSelectInput/MNFormSelectInput";
import { CIVIL_STATUS_CONFIG, CivilStatusType, GENDER_CONFIG, GenderType } from "types/Global/constants";
import { emailValidateChars, emailValidation } from "utils/lib/common";
import { DEFAULT_MAX, DEFAULT_MIN_MAX, DEFAULT_NAME_PATTERN, DEFAULT_NUMBER_ONLY, DEFAULT_PATTERN, getMaxLengthValidationMsg, getMinLengthValidationMsg, SUFFIX_EXTN_PATTERN } from "utils/lib/validations";

export interface iProfileSetupForm {
  emailAddress: string;
  mobileNumber: string;
  firstName: string;
  lastName: string;
  middleName: string;
  suffix?: string;
  gender: iGenericLookUpObj<GenderType> | iFormSearchDropdownProps | string;
  dateOfBirth: string;
  civilStatus: iGenericLookUpObj<CivilStatusType> | iFormSearchDropdownProps | string;
  currentStreetAddress: string;
  currentProvince: iFormSearchDropdownProps | string;
  currentMunicipality: iFormSearchDropdownProps | string;
  currentBarangay: iFormSearchDropdownProps | string;
  currentZipCode?: string;
  motherMaidenFirstName: string;
  motherMaidenMiddleName: string;
  motherMaidenLastName: string;
}

export const ProfileSetupFormProps = ({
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

  // Member Information
    emailAddressField: {
      label: "Email Address",
      name: "emailAddress",
      type: "text",
      placeholder: "email@domain.ph",
      maxlength: DEFAULT_MAX,
      rules: {
        required: "This field is required.",
        ...DEFAULT_MIN_MAX,
        pattern: emailValidation(),
        validate: (value: string) => {
          return emailValidateChars(value);
        },
      },
      showRequiredMarker: true,
    } as MNFormInputProps,

    mobileNumberField: {
      label: "Mobile Number",
      name: "mobileNumber",
      type: "tel",
      prefix: "+63",
      rules: {
        required: "This field is required",
        minLength: {
          value: 10,
          message: "Invalid contact number",
        },
      },
      showRequiredMarker: true,
    } as MNFormInputProps,

    firstNameField: {
      label: "First Name",
      name: "firstName",
      type: "text",
      placeholder: "Enter First Name",
      showRequiredMarker: true,
      maxlength: DEFAULT_MAX,
      rules: {
        required: "This field is required.",
        ...DEFAULT_MIN_MAX,
        ...DEFAULT_NAME_PATTERN("First Name"),
      },
    } as MNFormInputProps,

    middleNameField: {
      label: "Middle Name",
      name: "middleName",
      type: "text",
      placeholder: "Enter Middle Name",
      showRequiredMarker: true,
      maxlength: DEFAULT_MAX,
      noInputChck: true,
      noInputChckDescription: "No Middle Name",
      rules: {
        required: "This field is required.",
        ...DEFAULT_MIN_MAX,
        ...DEFAULT_PATTERN("Middle Name"),
      },
    } as MNFormInputProps,

    lastNameField: {
      label: "Last Name",
      name: "lastName",
      type: "text",
      placeholder: "Enter Last Name",
      showRequiredMarker: true,
      maxlength: DEFAULT_MAX,
      rules: {
        required: "This field is required.",
        ...DEFAULT_MIN_MAX,
        ...DEFAULT_NAME_PATTERN("Last Name"),
      },
    } as MNFormInputProps,
    
    extensionNameField: {
      label: "Extension / Suffix",
      name: "suffix",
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
    } as MNFormInputProps,

    genderField: {
      label: "Gender",
      name: "gender",
      placeholder: "Select Gender",
      showRequiredMarker: true,
      selectOptions: Object.entries(GENDER_CONFIG).map(([key, value]) => {
        return {
          value: value.id,
          key: key,
          label: value.name,
        };
      }),
      rules: {
        required: "Select a gender",
      },
    } as MNFormSelectInputProps,

    dateOfBirthField: {
      label: "Date of Birth",
      name: "dateOfBirth",
      // max: max21yrsOldDate,
      rules: {
        required: "This field is required.",
      },
      showRequiredMarker: true,
    } as MNFormDateInputV2Props,

    civilStatusField: {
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
    } as MNFormSelectInputProps,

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

  // Mother's Maiden Name

    motherFirstNameField: {
      label: "Mother's Maiden First Name",
      name: "motherMaidenFirstName",
      type: "text",
      placeholder: "Enter Mother's Maiden First Name",
      maxlength: DEFAULT_MAX,
      rules: {
        required: "This field is required.",
        ...DEFAULT_MIN_MAX,
        ...DEFAULT_NAME_PATTERN("mother's maiden first name"),
      },
      showRequiredMarker: true,
    } as MNFormInputProps,

    motherMiddleNameField: {
      label: "Mother's Maiden Middle Name",
      name: "motherMaidenMiddleName",
      type: "text",
      placeholder: "Enter Mother's Maiden Middle Name",
      showRequiredMarker: true,
      noInputChck: true,
      noInputChckDescription: "No Middle Name",
      maxlength: DEFAULT_MAX,
      rules: {
        required: "This field is required.",
        ...DEFAULT_MIN_MAX,
        ...DEFAULT_NAME_PATTERN("mother's maiden middle name"),
      },
    } as MNFormInputProps,

    motherLastNameField: {
      label: "Mother's Maiden Last Name",
      name: "motherMaidenLastName",
      type: "text",
      placeholder: "Enter Mother's Maiden Last Name",
      maxlength: DEFAULT_MAX,
      rules: {
        required: "This field is required.",
        ...DEFAULT_MIN_MAX,
        ...DEFAULT_NAME_PATTERN("mother's maiden last name"),
      },
      showRequiredMarker: true,
    } as MNFormInputProps,

  }
}