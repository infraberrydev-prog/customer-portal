import { FormProvider, SubmitHandler, useForm } from "react-hook-form";

import "./UserInfo.scss";
import {
  MNFormDateInput,
  MNFormDateInputProps,
} from "components/forms/MNFormDateInput/MNFormDateInput";
import dayjs from "dayjs";
import { MNButton } from "components/MNButton/MNButton";
import { useEffect, useMemo } from "react";
import {
  MNFormInput,
  MNFormInputProps,
} from "components/forms/MNFormInput/MNFormInput";
import {
  iSelectOptions,
  MNFormSelectInput,
  MNFormSelectInputProps,
} from "components/forms/MNFormSelectInput/MNFormSelectInput";
import MNFormSearchAutoComplete, {
  MNFormSearchAutoCompleteProps,
} from "components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import { GENDER_CONFIG } from "types/Global/constants";
import { IonLabel } from "@ionic/react";
import { useBreakpoint, getApiErrorMsg } from "utils/global";
import { useFormsStore } from "stores/global/forms";

import { useAuthStore } from "stores/global/auth";
import { useLocationStore } from "stores/global/location";
import useLocationProvider from "src/providers/useLocationProvider";
import { shallow } from "zustand/shallow";
import { iStaticOptions } from "types/Global/constants";
import { Province } from "types/User/location";
import { find, isEmpty } from "lodash";
import { iSearchSelectOptions } from "components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import { UpdateUserMediflex } from "types/User/users";
import { updateUserProfile } from "services/auth";
import { AxiosError } from "axios";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { useInitAuthUser } from "utils/hooks/useInitAuthUser";
import {
  DEFAULT_DATE_FORMAT,
  DEFAULT_MAX,
  DEFAULT_MIN_MAX,
  DEFAULT_NUMBER_ONLY,
  DEFAULT_PATTERN,
  getMaxLengthValidationMsg,
  getMinLengthValidationMsg,
  SUFFIX_EXTN_PATTERN,
} from "../../../../utils/lib/validations";
import WarningLogOut from "../../../../routes/WarningLogOut";
import { useMNDialogStore } from "../../../../components/MNDialog/store";

interface iUserInfoForm {
  firstName: string;
  lastName: string;
  middleName: string;
  extensionName: string;
  gender: string | iSelectOptions;
  dateOfBirth: string;
  dateRegistered: string;
  streetAddress: string;
  zipCode: string;
  emailAddress: string;
  municipality: iSelectOptions | string;
  province: iSearchSelectOptions;
  contactNumber: string;
}

const UserInfo = () => {
  const breakpoint = useBreakpoint();
  const { setFormLoading } = useFormsStore();
  const useFormMethods = useForm<iUserInfoForm>({
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      middleName: "",
      extensionName: "",
      gender: "",
      streetAddress: "",
      province: {},
      municipality: "",
      zipCode: "",
      contactNumber: "",
      dateOfBirth: "",
      emailAddress: "",
      dateRegistered: "",
    },
  });
  const {
    handleSubmit,
    watch,
    resetField,
    formState: { isDirty, errors, isValid },
  } = useFormMethods;
  const { handleRefetchUserData } = useInitAuthUser();
  const { showDialog } = useMNDialogStore();

  useLocationProvider();

  const [authUser] = useAuthStore((store) => [store.authUser], shallow);
  const [provinces] = useLocationStore((store) => [store.provinces], shallow);

  const watchProvinceField = watch("province");
  const max21yrsOldDate = dayjs()
    .subtract(18, "year")
    .format(DEFAULT_DATE_FORMAT);

  const dateOfBirthField: MNFormDateInputProps = {
    label: "Date of Birth",
    name: "dateOfBirth",
    title: "Date of Birth",
    presentation: "date",
    max: max21yrsOldDate,
    showRequiredMarker: true,
    rules: {
      required: "This field is required.",
    },
  };

  const firstNameField: MNFormInputProps = {
    label: "First Name",
    name: "firstName",
    type: "text",
    placeholder: "Enter First Name",
    showRequiredMarker: true,
    maxlength: DEFAULT_MAX,
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      ...DEFAULT_PATTERN("first name"),
    },
  };
  const lastNameField: MNFormInputProps = {
    label: "Last Name",
    name: "lastName",
    type: "text",
    placeholder: "Enter Last Name",
    showRequiredMarker: true,
    maxlength: DEFAULT_MAX,
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      ...DEFAULT_PATTERN("last name"),
    },
  };

  const middleNameField: MNFormInputProps = {
    label: "Middle Name",
    name: "middleName",
    type: "text",
    placeholder: "Enter Middle Name",
    maxlength: DEFAULT_MAX,
    rules: {
      ...DEFAULT_MIN_MAX,
      ...DEFAULT_PATTERN("middle name"),
    },
  };

  const extensionNameField: MNFormInputProps = {
    label: "Extension / Suffix",
    name: "extensionName",
    type: "text",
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

  const genderField: MNFormSelectInputProps = {
    label: "Gender",
    name: "gender",
    type: "text",
    placeholder: "Select a gender",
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

  const streeAddressField: MNFormInputProps = {
    label: "Street Address",
    name: "streetAddress",
    type: "text",
    placeholder: "Street Address",
    showRequiredMarker: true,
    maxlength: 255,
    rules: {
      required: "This field is required.",
      pattern: {
        value: /^(?!\s*$)(?!.*\s{2,})[A-Za-z0-9 ,.&#']+$/,
        message: "Invalid street address",
      },
    },
  };

  const provinceField: MNFormSearchAutoCompleteProps = useMemo(() => {
    return {
      label: "Province",
      name: "province",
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
      customOnChange: () => {
        resetField("municipality", { defaultValue: "" });
      },
      onSearch: async (query: string) => {
        // Simulate an API call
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
  }, [watchProvinceField, provinces]);
  console.log("selectedFilteredProvince --- ", selectedFilteredProvince);

  const municipalityCityField: MNFormSelectInputProps = useMemo(() => {
    return {
      label: "Municipality / City",
      name: "municipality",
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
  }, [selectedFilteredProvince, authUser]);

  const zipCodeField: MNFormInputProps = {
    label: "Zip Code",
    name: "zipCode",
    type: "text",
    placeholder: "Enter Zip Code",
    maxlength: 4,
    rules: {
      pattern: {
        value: DEFAULT_NUMBER_ONLY,
        message: "Invalid ZIP code",
      },
    },
  };

  const emailField: MNFormInputProps = {
    label: "Email",
    name: "emailAddress",
    type: "text",
    disabled: true,
  };

  const contactNumberField: MNFormInputProps = {
    label: "Contact Number",
    name: "contactNumber",
    showRequiredMarker: true,
    rules: {
      required: "This field is required",
      minLength: {
        value: 10,
        message: "Invalid contact number",
      },
    },
  };

  const registrationDateField: MNFormInputProps = {
    label: "Date of Registration",
    name: "dateRegistered",
    type: "text",
    placeholder: DEFAULT_DATE_FORMAT,
    disabled: true,
  };

  const handleShowLogOutWarning = () => {
    showDialog({ dialogComponent: <WarningLogOut /> });
  };

  const onSubmit: SubmitHandler<iUserInfoForm> = async (data) => {
    console.log("data -- ", data);
    const dateOfBirth = dayjs(data.dateOfBirth).toString();
    console.log("dateOfBirth ---- ", dateOfBirth);
    setFormLoading(true);
    try {
      const userData = {
        email: data?.emailAddress,
        firstName: data?.firstName,
        middleName: data?.middleName,
        lastName: data?.lastName,
        suffix: data?.extensionName,
        phoneNumber: data?.contactNumber,
        gender:
          data?.gender && typeof data.gender === "object"
            ? data.gender.value
            : data.gender,
        birthDate: dayjs(data?.dateOfBirth).format(DEFAULT_DATE_FORMAT),
        address: data?.streetAddress,
        city:
          data?.municipality && typeof data.municipality === "object"
            ? data.municipality.value
            : data.municipality,
        postalCode: data?.zipCode,
      } as UpdateUserMediflex;
      console.info(userData);

      await updateUserProfile(userData);

      showToast("success", {
        message: "Personal details updated",
      });

      handleRefetchUserData();

      setFormLoading(false);
    } catch (error) {
      console.log("error -- ", error);
      const axiosError = error as unknown as AxiosError;
      if (
        axiosError &&
        axiosError.response &&
        axiosError.response?.status === 401
      ) {
        handleShowLogOutWarning(); // todo: when user token session expires logout it -> recheck this implement with BE
      } else {
        const errorResp = getApiErrorMsg(axiosError);
        showToast("error", {
          message: errorResp,
        });
      }

      setFormLoading(false);
    }
  };

  const handlSetDefaultValues = () => {
    if (authUser) {
      resetField("firstName", {
        defaultValue: authUser?.userDetails.firstName,
      });
      resetField("lastName", { defaultValue: authUser?.userDetails.lastName });
      resetField("middleName", {
        defaultValue: authUser?.userDetails.middleName,
      });
      resetField("extensionName", {
        defaultValue: authUser?.userDetails.suffix,
      });
      resetField("gender", { defaultValue: authUser?.userDetails.gender });
      resetField("streetAddress", {
        defaultValue: authUser?.userDetails.address,
      });
      resetField("province", {
        defaultValue: {
          key: authUser?.userDetails.provinceCode,
          label: authUser?.userDetails.provinceName || "",
          value: authUser?.userDetails.provinceCode,
        },
      });
      resetField("municipality", {
        defaultValue: authUser?.userDetails.cityMunicipalCode,
      });
      resetField("zipCode", { defaultValue: authUser?.userDetails.postalCode });
      resetField("contactNumber", {
        defaultValue: authUser?.userDetails.phoneNumber,
      });
      resetField("dateOfBirth", {
        defaultValue: dayjs(authUser?.userDetails.birthDate)
          .format(DEFAULT_DATE_FORMAT)
          .toString(),
      });
      resetField("emailAddress", { defaultValue: authUser?.userDetails.email });
      resetField("dateRegistered", {
        defaultValue: dayjs(authUser?.userDetails.dateRegistered).format(
          `${DEFAULT_DATE_FORMAT} hh:mm A`
        ),
      });
    }
  };

  useEffect(() => {
    handlSetDefaultValues();
  }, [authUser]);

  const lastUpdateDate = dayjs(
    authUser?.userDetails.lastDateUpdated
      ? authUser?.userDetails.lastDateUpdated
      : new Date()
  ).format("MMM DD, YYYY hh:mm A");
  const handleKeyDown = (event: React.KeyboardEvent) => {
    const charCode = event.key;
    // Check if the pressed key is not a number (0-9) or control keys (like Backspace)
    if (!/^[0-9]$/.test(charCode) && event.key !== "Backspace") {
      event.preventDefault();
    }
  };

  return (
    <div
      className={`user-info-card mn-card secondary mn-border-color ${breakpoint}`}
    >
      <FormProvider {...useFormMethods}>
        <div className="user-form-ctnr">
          <div className="mn-flex gap-16 user-inputs-ctnr">
            <MNFormInput className="user-info-inputs" {...firstNameField} />
            <MNFormInput className="user-info-inputs" {...lastNameField} />
          </div>
          <div className="mn-flex item-center gap-16 user-inputs-ctnr">
            <MNFormInput className="user-info-inputs" {...middleNameField} />
            <MNFormInput className="user-info-inputs" {...extensionNameField} />
          </div>
          <div className="mn-flex item-center gap-16 user-inputs-ctnr">
            <MNFormSelectInput
              className="user-info-inputs"
              {...genderField}
              formMode={"editable"}
            />
            <MNFormDateInput
              className="user-info-inputs"
              {...dateOfBirthField}
              isFormComponent
            />
          </div>
          <div className="mn-flex item-center gap-16 user-inputs-ctnr">
            <MNFormInput className="user-info-inputs" {...streeAddressField} />

            <MNFormSearchAutoComplete {...provinceField} />
          </div>
          <div className="mn-flex item-center gap-16 user-inputs-ctnr">
            <MNFormSelectInput
              {...municipalityCityField}
              formMode={"editable"}
            />
            <MNFormInput
              className="user-info-inputs"
              {...zipCodeField}
              onKeyDown={handleKeyDown}
            />
          </div>
          <div className="mn-flex item-center gap-16 user-inputs-ctnr">
            <MNFormInput className="user-info-inputs" {...emailField} />
            <MNFormInput
              className="user-info-inputs"
              {...contactNumberField}
              maxlength={10}
              onKeyDown={handleKeyDown}
              type="tel"
            />
          </div>
          <div className="mn-flex item-center gap-16 user-inputs-ctnr">
            <MNFormInput
              className="user-info-inputs dateReg"
              {...registrationDateField}
            />
          </div>
        </div>
      </FormProvider>
      <IonLabel className="user-info-updated-date">{`Last updated: ${lastUpdateDate}`}</IonLabel>
      <MNButton
        className="user-info-save-btn"
        onClick={handleSubmit(onSubmit)}
        disabled={!isDirty || !isEmpty(errors) || !isValid}
      >
        Save Changes
      </MNButton>
    </div>
  );
};

export default UserInfo;
