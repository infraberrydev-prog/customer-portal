import "./LoginCredentialsForm.scss";
import { useMemo } from "react";
import { iSelectOptions } from "components/forms/MNFormSelectInput/MNFormSelectInput";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { IonLabel } from "@ionic/react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { useLoginCredentialsStore } from "../useLoginCredentialsStore";
import { MNFormInputProps } from "components/forms/MNFormInput/MNFormInput";
import {
  MNFormSelectInputProps,
  MNFormSelectInput,
} from "components/forms/MNFormSelectInput/MNFormSelectInput";
import { MNFormInput } from "components/forms/MNFormInput/MNFormInput";
import { MNButton } from "components/MNButton/MNButton";
import { useBreakpoint } from "utils/global";
import { GENDER_CONFIG } from "types/Global/constants";
import ROUTES_URL from "routes/constants/routes";
import {
  DEFAULT_MAX,
  DEFAULT_MIN_MAX,
  DEFAULT_PATTERN,
  getMaxLengthValidationMsg,
  getMinLengthValidationMsg,
  SUFFIX_EXTN_PATTERN,
} from "utils/lib/validations";

export interface iLogInCredentialsForm {
  firstName: string;
  middleName: string;
  lastName: string;
  extensionName?: string;
  gender: iSelectOptions | string;
  yearOfBirth: number;
  mothersMaidenFirstName: string;
  mothersMaidenLastName: string;
}

const LoginCredentialsForm = () => {
  const { goTo } = useNavigateAnimation();
  const { setLoginCredentialsData } = useLoginCredentialsStore();
  const breakpoint = useBreakpoint();

  const useFormMethods = useForm<iLogInCredentialsForm>({
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      firstName: "",
      middleName: "",
      lastName: "",
      gender: "",
      yearOfBirth: undefined,
      mothersMaidenFirstName: "",
      mothersMaidenLastName: "",
    },
  });
  const { handleSubmit, watch } = useFormMethods;
  const formWatch =
    watch([
      "firstName",
      "middleName",
      "lastName",
      "gender",
      "yearOfBirth",
      "mothersMaidenFirstName",
      "mothersMaidenLastName",
    ]) || [];

  const hasEmptyFields = useMemo(() => {
    return formWatch.some((field, index) => {
      const fieldNames = [
        "firstName",
        "middleName",
        "lastName",
        "gender",
        "yearOfBirth",
        "mothersMaidenFirstName",
        "mothersMaidenLastName",
      ];

      const fieldName = fieldNames[index];
      if (fieldName === "middleName") {
        return false;
      }
      if (typeof field === "object" && field !== null) {
        return !field.value;
      }
      return !field || field === "";
    });
  }, [formWatch]);

  const onSubmit: SubmitHandler<iLogInCredentialsForm> = async (data) => {
    setLoginCredentialsData(data);
    console.log("data: ", data);
  };

  const firstNameField: MNFormInputProps = {
    label: "First Name",
    name: "firstName",
    type: "text",
    placeholder: "Enter First Name",
    showRequiredMarker: true,
    rules: {
      required: "This field is required.",
    },
  };
  const middleNameField: MNFormInputProps = {
    label: "Middle Name",
    name: "middleName",
    type: "text",
    placeholder: "Enter Middle Name",
    showRequiredMarker: true,
    maxlength: DEFAULT_MAX,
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
    placeholder: "Enter Last Name",
    showRequiredMarker: true,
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
      required: "Please select a gender",
    },
  };
  const birthYearField: MNFormInputProps = {
    label: "Year of Birth",
    name: "yearOfBirth",
    type: "number",
    placeholder: "Enter Year of Birth",
    showRequiredMarker: true,
    rules: {
      required: "This field is required.",
    },
  };
  const mothersFirstNameField: MNFormInputProps = {
    label: "Mother's Maiden First Name",
    name: "mothersMaidenFirstName",
    type: "text",
    showRequiredMarker: true,
    placeholder: "Enter Mother's Maiden First Name",
    rules: {
      required: "This field is required.",
    },
  };
  const mothersLastNameField: MNFormInputProps = {
    label: "Mother's Maiden Last Name",
    name: "mothersMaidenLastName",
    type: "text",
    showRequiredMarker: true,
    placeholder: "Enter Mother's Maiden Last Name",
    rules: {
      required: "This field is required.",
    },
  };

  return (
    <div
      className={`login-credentials-form-contents ${breakpoint} mn-card secondary mn-border-color`}
    >
      <div className="form-title-desc dark">
        <div className="form-title">{`Can't Login?`}</div>
        <div className="su-note-box">
          <IonLabel className="su-note">
            Enter your credentials to identify your existing account and receive
            an OTP at your registered email address.
          </IonLabel>
        </div>
      </div>

      <div className="cant-login-form-fields">
        <FormProvider {...useFormMethods}>
          <div className="cant-login-form-fields-title"> Member Details </div>
          <div className="cant-login-form-fields-content">
            <div className="cant-login-form-fields-content column">
              <MNFormInput {...firstNameField} />
              <MNFormInput {...lastNameField} />
              <MNFormSelectInput {...genderField} />
            </div>
            <div className="cant-login-form-fields-content column">
              <MNFormInput {...middleNameField} />
              <MNFormInput {...extensionNameField} />
              <MNFormInput {...birthYearField} />
            </div>
          </div>

          <div className="cant-login-form-fields-title">
            {" "}
            Mother's Maiden Name{" "}
          </div>
          <div className="cant-login-form-fields-content">
            <div className="cant-login-form-fields-content column">
              <MNFormInput {...mothersFirstNameField} />
              <MNFormInput {...mothersLastNameField} />
            </div>
          </div>

          <div className="submit-btn">
            <MNButton
              className="login-credentials-btn-back"
              color={"fill"}
              //disabled={hasEmptyFields}
              onClick={() => goTo(ROUTES_URL.logIn)}
              isFormComponent
            >
              Cancel
            </MNButton>
            <MNButton
              className="contact-btn-submit"
              disabled={hasEmptyFields}
              onClick={handleSubmit(onSubmit)} // TODO: follow the pattern of Login, if submit slide to OTP screen.
              isFormComponent
            >
              Submit
            </MNButton>
          </div>
        </FormProvider>
      </div>
    </div>
  );
};

export default LoginCredentialsForm;
