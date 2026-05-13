import { MNFormDateInputProps } from "components/forms/MNFormDateInput/MNFormDateInput";
import { MNFormDateInputV2Props } from "components/forms/MNFormDateInputV2/MNFormDateInputV2";
import { MNFormInputProps } from "components/forms/MNFormInput/MNFormInput";
import { MNFormSelectInputProps } from "components/forms/MNFormSelectInput/MNFormSelectInput";
import { CIVIL_STATUS_CONFIG, GENDER_CONFIG } from "types/Global/constants";
import { emailValidateChars, emailValidation, max21yrsOldDate } from "utils/lib/common";
import { 
  DEFAULT_MAX, 
  DEFAULT_MIN_MAX, 
  DEFAULT_NAME_PATTERN, 
  DEFAULT_NUMBER_ONLY, 
  DEFAULT_PATTERN, 
  getMaxLengthValidationMsg, 
  getMinLengthValidationMsg, 
  SUFFIX_EXTN_PATTERN 
} from "utils/lib/validations";

export const MemberInfoFormProps = () => {
    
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
      max: max21yrsOldDate,
      rules: {
        required: "This field is required.",
      },
      showRequiredMarker: true,
    } as MNFormDateInputV2Props | MNFormDateInputProps,

    birthYearField: {
      label: "Year of Birth",
      name: "birthYear",
      type: "text",
      placeholder: "Enter Year of Birth",
      showRequiredMarker: true,
      maxlength: 4,
      rules: {
        required: "This field is required.",
        minLength: { value: 4, message: "Invalid year of birth" },
        maxLength: { value: 4, message: "Invalid year of birth" },
        pattern: {
          value: DEFAULT_NUMBER_ONLY,
          message: "Invalid year of birth",
        },
      },
      onKeyDown: (e: React.KeyboardEvent) => {
        const allowedKeys = [
          "Backspace",
          "Tab",
          "ArrowLeft",
          "ArrowRight",
          "Delete",
        ];
        if (!/^[0-9]$/.test(e.key) && !allowedKeys.includes(e.key)) {
          e.preventDefault();
        }
      },
    } as  MNFormInputProps,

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

    // Verify Your Account (new) info
    corporateIdField: {
      label: "Corporate ID",
      name: "corporateId",
      type: "text",
      placeholder: "Enter Corporate ID No.",
      showRequiredMarker: true,
      maxlength: 30,
      rules: {
        required: "This field is required.",
        ...DEFAULT_MIN_MAX,
        ...DEFAULT_NAME_PATTERN("Corporate ID"),
      },
      popOver: "What is my corporate ID? For corporate account members, your corporate ID is provided to you by your Human Resources representative.",
    } as MNFormInputProps,
  }
}