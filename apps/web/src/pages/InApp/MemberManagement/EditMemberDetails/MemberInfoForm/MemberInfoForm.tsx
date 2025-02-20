import { IonLabel, IonImg } from "@ionic/react";
import photoId from "assets/genericPNG/generic-photo-id.png";
import "./MemberInfoForm.scss";
import { useMemberManagementStore } from "../../store";
import { UserIcon } from "assets/index";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import { useFormContext } from "react-hook-form";
import {
  MNFormSelectInput,
  MNFormSelectInputProps,
  iSelectOptions,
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
} from "utils/lib/validations";
import MNFormSearchAutoComplete, {
  MNFormSearchAutoCompleteProps,
  iSearchSelectOptions,
} from "components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import { useEffect, useMemo } from "react";
import useLocationProvider from "src/providers/useLocationProvider";
import { useLocationStore } from "stores/global/location";
import { shallow } from "zustand/shallow";
import { find, isEmpty } from "lodash";
import { iStaticOptions } from "types/Global/constants";
import { Province } from "types/User/location";
import { emailValidateChars, emailValidation } from "utils/lib/common";
import { validateUserEmailExists } from "services/auth";

export interface iMemberInfoForm {
  firstName: string;
  lastName: string;
  middleName?: string;
  extensionName?: string;
  gender: iSelectOptions | string;
  placeOfBirthMunicipality: iSelectOptions | string;
  placeOfBirthProvince: iSearchSelectOptions | string;
  personalEmailAddress: string;
  personalMobileNumber: string;
  dateOfBirth: string;
}

const MemberInfoForm = () => {
  const { memberDetails } = useMemberManagementStore();
  const { watch, resetField } = useFormContext<iMemberInfoForm>();

  const firstNameField: MNFormInputProps = {
    label: "First Name",
    name: "firstName",
    type: "text",
    showRequiredMarker: true,
    placeholder: "Enter First Name",
    rules: {
      required: "This field is required.",
    },
  };

  const middleNameField: MNFormInputProps = {
    label: "Middle Name",
    name: "middleName",
    type: "text",
    showOptionalMarker: true,
    placeholder: "Enter Middle Name",
  };

  const lastNameField: MNFormInputProps = {
    label: "Last Name",
    name: "lastName",
    type: "text",
    showRequiredMarker: true,
    placeholder: "Enter Last Name",
    rules: {
      required: "This field is required.",
    },
  };

  const extensionNameField: MNFormInputProps = {
    label: "Extension / Suffix",
    name: "extensionName",
    type: "text",
    showOptionalMarker: true,
    placeholder: "Jr., Sr., I, II, III, etc.",
  };

  const personalEmailField: MNFormInputProps = {
    label: "Personal Email Address",
    name: "personalEmailAddress",
    type: "email",
    placeholder: "email@domain.com",
    showRequiredMarker: true,
    maxlength: DEFAULT_MAX,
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
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      pattern: emailValidation(),
      validate: async (value: string) => {
        if (emailValidateChars(value) === true) {
          try {
            const respEmailValidate = await validateUserEmailExists({
              email: value,
            });
            if (respEmailValidate.isExists) {
              return "Email address is already taken";
            }
          } catch (error) {
            // silent error - api returns not found
            console.log(error);
          }
        } else {
          return emailValidateChars(value);
        }
      },
    },
  };

  const personalMobileNumberField: MNFormInputProps = {
    label: "Personal Mobile Number",
    name: "personalMobileNumber",
    showRequiredMarker: true,
    rules: {
      required: "This field is required",
      minLength: {
        value: 10,
        message: "Invalid mobile number",
      },
    },
  };

  const GENDER_CONFIG: {
    [id: string]: {
      id: string;
      name: string;
    };
  } = {
    male: {
      id: "male",
      name: "Male",
    },
    female: {
      id: "female",
      name: "Female",
    },
    others: {
      id: "others",
      name: "Others",
    },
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
    showRequiredMarker: true,
    placeholder: "Mother's Maiden Name",
    rules: {
      required: "This field is required.",
    },
  };

  const CIVIL_STATUS_CONFIG: {
    [id: string]: {
      id: string;
      name: string;
    };
  } = {
    single: {
      id: "single",
      name: "Single",
    },
    married: {
      id: "married",
      name: "Married",
    },
    widowed: {
      id: "widowed",
      name: "Widowed",
    },
    seperated: {
      id: "seperated",
      name: "Seperated",
    },
    divorced: {
      id: "divorced",
      name: "Divorced",
    },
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

  const nationalityField: MNFormInputProps = {
    label: "Nationality Field",
    name: "nationalityField",
    type: "text",
    showRequiredMarker: true,
    placeholder: "Nationality Field",
    rules: {
      required: "This field is required.",
    },
  };

  const watchProvinceField = watch("placeOfBirthProvince");

  useLocationProvider();
  const [provinces] = useLocationStore((store) => [store.provinces], shallow);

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
    resetField("placeOfBirthMunicipality");
  }, [selectedFilteredProvince]);

  const placeOfBirthMunicipalityField: MNFormSelectInputProps = useMemo(() => {
    return {
      label: "Place of Birth - Municipality / City",
      name: "placeOfBirthMunicipality",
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

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const charCode = event.key;
    // Check if the pressed key is not a number (0-9) or control keys (like Backspace)
    if (!/^[0-9]$/.test(charCode) && event.key !== "Backspace") {
      event.preventDefault();
    }
  };

  return (
    <div className="mm-view-details">
      <div className="mm-view-details mm-headline">
        <div className="mm-photo-content">
          {memberDetails?.status === "active" ? (
            <IonImg src={photoId} class="id-photo" />
          ) : (
            <UserIcon />
          )}

          <div className="mm-id-content">
            <div className="id-name">
              <span className="id-name-label">Juan S. Dela Cruz</span>{" "}
              <span>
                <IonLabel
                  className={`mn-status-container ${memberDetails?.status}`}
                >
                  {memberDetails?.status}
                </IonLabel>
              </span>
            </div>
            <div className="id-num-label">Mediflex ID:</div>
            <div className="id-num-value">
              {memberDetails?.status === "active" ? "0088-8812-7778-0098" : "_"}
            </div>
          </div>
        </div>
      </div>
      <div className="mm-view-detals-header">
        <div className="member-view-subtitle">Member Information</div>
      </div>

      <div className="mm-view-details-content-row">
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormInput className="mi-first-name-inputs" {...firstNameField} />
          </div>
        </div>
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormInput
              className="mi-middle-name-inputs"
              {...middleNameField}
            />
          </div>
        </div>
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormInput className="mi-last-name-inputs" {...lastNameField} />
          </div>
        </div>
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormInput
              className="mi-extension-name-inputs"
              {...extensionNameField}
            />
          </div>
        </div>
      </div>

      <div className="mm-view-details-content-row">
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormInput
              className="mi-personal-email-inputs"
              {...personalEmailField}
            />
          </div>
        </div>
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormInput
              className="mi-personal-mobile-inputs"
              maxlength={10}
              onKeyDown={handleKeyDown}
              type="tel"
              {...personalMobileNumberField}
            />
          </div>
        </div>
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormSelectInput className="mi-gender-inputs" {...genderField} />
          </div>
        </div>
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormDateInput {...dateOfBirthField} isFormComponent />
          </div>
        </div>
      </div>

      <div className="mm-view-details-content-row">
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormInput
              className="mi-mothers-name-inputs"
              {...mothersNameField}
            />
          </div>
        </div>
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormSelectInput
              className="mi-civil-status-inputs"
              {...civilStatusField}
            />
          </div>
        </div>
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormInput
              className="mi-nationality-inputs"
              {...nationalityField}
            />
          </div>
        </div>
        <div className="mm-view-details-content cols-4" />
      </div>
      <div className="mm-view-details-content-row">
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormSearchAutoComplete {...placeOfBirthProvinceField} />
          </div>
        </div>
        <div className="mm-view-details-content cols-4">
          <div className="mn-flex">
            <MNFormSelectInput {...placeOfBirthMunicipalityField} />
          </div>
        </div>
        <div className="mm-view-details-content cols-4" />
        <div className="mm-view-details-content cols-4" />
      </div>
    </div>
  );
};

export default MemberInfoForm;
