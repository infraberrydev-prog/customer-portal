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
import {
  emailValidateChars,
  emailValidation,
  getSearchDropdownValueMapper,
} from "utils/lib/common";
import { validateUserEmailExists } from "services/auth";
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
        if (isEmpty(watchProvinceField)) {
          return null;
        }
        const resp = await getCityMunicipals({
          searchValue:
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
    disabled: true,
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
    name: "motherMaidenName",
    type: "text",
    disabled: true,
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

  const accountStatus = memberDetails?.status;

  console.log("INFO STORE -- memberDetails -- ", memberDetails);

  useEffect(() => {
    resetField("firstName", { defaultValue: memberDetails?.firstName });
    resetField("extensionName", { defaultValue: memberDetails?.extensionName });
    resetField("lastName", { defaultValue: memberDetails?.lastName });
    resetField("middleName", { defaultValue: memberDetails?.middleName });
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

  useEffect(() => {
    resetField("placeOfBirthMunicipality", {
      defaultValue: getSearchDropdownValueMapper(
        memberDetails?.placeOfBirthMunicipality as iGenericLookUpObj
      ),
    });
  }, [respCityMunicipal]);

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
                ? memberDetails?.cardInfo.cardNumber
                : "-"}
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
