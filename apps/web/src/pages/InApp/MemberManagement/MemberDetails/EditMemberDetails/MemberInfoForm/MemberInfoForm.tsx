import { IonLabel, IonImg } from "@ionic/react";
import { useQuery } from "@tanstack/react-query";
import isEmpty from "lodash/isEmpty";
import photoId from "assets/genericPNG/generic-photo-id.png";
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
  DEFAULT_PATTERN,
} from "utils/lib/validations";
import MNFormSearchAutoComplete, {
  iSearchSelectOptions,
  MNFormSearchAutoCompleteProps,
} from "components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import { useEffect, useMemo } from "react";

import {
  CIVIL_STATUS_CONFIG,
  NATIONALITY_CONFIG,
  GENDER_CONFIG,
} from "types/Global/constants";
import { emailValidateChars, emailValidation } from "utils/lib/common";
import { validateUserEmailExists } from "services/auth";
import { useFormContext } from "react-hook-form";
import {
  getCityMunicipals,
  getCountries,
  getProvinces,
} from "../../../../../../services/location";
import { iGenericLookUpObj } from "../../../../../../types/Global/global";

export interface iMemberInfoForm {
  firstName: string;
  lastName: string;
  middleName?: string;
  extensionName?: string;
  civilStatus: iGenericLookUpObj | iSelectOptions;
  nationality: iGenericLookUpObj | iSelectOptions;
  gender: iGenericLookUpObj | iSelectOptions;
  placeOfBirthCountry: iGenericLookUpObj | iSearchSelectOptions;
  placeOfBirthProvince: iGenericLookUpObj | iSearchSelectOptions;
  placeOfBirthMunicipality: iGenericLookUpObj | iSelectOptions;
  personalEmailAddress: string;
  personalMobileNumber: string;
  dateOfBirth: string;
}

const MemberInfoForm = () => {
  const { memberDetails } = useMemberManagementStore();
  const { watch, resetField } = useFormContext<iMemberInfoForm>();
  const watchCountryField = watch("placeOfBirthCountry");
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
        if (
          isEmpty(watchProvinceField) ||
          typeof watchProvinceField !== "object"
        ) {
          return null;
        }
        const resp = await getCityMunicipals({
          searchValue:
            typeof watchProvinceField === "object" &&
            (watchProvinceField as iSearchSelectOptions).value
              ? ((watchProvinceField as iSearchSelectOptions).value as string)
              : (watchProvinceField as iGenericLookUpObj).description,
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
    rules: {
      required: "This field is required.",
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
    type: "tel",
    rules: {
      required: "This field is required",
      minLength: {
        value: 10,
        message: "Invalid mobile number",
      },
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
    name: "nationalityField",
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
        disabled: isEmpty(watchCountryField),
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
    }, [respProvinces, watchCountryField]);

  useEffect(() => {
    resetField("placeOfBirthMunicipality");
  }, [respCityMunicipal]);

  useEffect(() => {
    resetField("placeOfBirthProvince");
  }, [watchCountryField]);

  const placeOfBirthMunicipalityField: MNFormSelectInputProps = useMemo(() => {
    return {
      label: "Place of Birth - Municipality / City",
      name: "placeOfBirthMunicipality",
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
            <MNFormSelectInput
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
            <MNFormSearchAutoComplete {...placeOfBirthCountryField} />
          </div>
        </div>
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
      </div>
    </div>
  );
};

export default MemberInfoForm;
