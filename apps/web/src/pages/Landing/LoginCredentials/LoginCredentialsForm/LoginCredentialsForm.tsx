import "./LoginCredentialsForm.scss"
import { useMemo } from "react";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { IonLabel } from "@ionic/react";
import { iSelectOptions } from "components/forms/MNFormSelectInput/MNFormSelectInput";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { MNFormInputProps } from "components/forms/MNFormInput/MNFormInput";
import { MNFormSelectInputProps, MNFormSelectInput } from "components/forms/MNFormSelectInput/MNFormSelectInput";
import { MNFormInput } from "components/forms/MNFormInput/MNFormInput";
import { MNFormCheckbox, MNFormCheckboxProps } from "components/forms/MNFormCheckbox/MNFormCheckbox";
import { MNButton } from "components/MNButton/MNButton";
import { useBreakpoint } from "utils/global";
import { GENDER_CONFIG } from "types/Global/constants";
import ROUTES_URL from "routes/constants/routes";
import { validateLoginCredentials } from "services/auth";
import { useLoginStore } from "pages/Landing/LogIn/useLoginStore";

export interface iLogInCredentialsForm {
  first_name: string;
  middle_name: string;
  no_middle_name?: boolean;
  last_name: string;
  extension_name?: string;
  gender: iSelectOptions;
  birth_year: number;
  mother_maiden_first_name: string;
  mother_maiden_last_name: string;
}

const LoginCredentialsForm = () => {
  const { goTo } = useNavigateAnimation();
  const { setEmailAddress, setMaskedEmailAddress, setRenderPage } = useLoginStore();
  const breakpoint = useBreakpoint();

  const useFormMethods = useForm<iLogInCredentialsForm>({
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      first_name: "",
      middle_name: "",
      last_name: "",
      gender: undefined,
      birth_year: undefined,
      mother_maiden_first_name: "",
      mother_maiden_last_name: "",
    },
  });
  const { handleSubmit, watch } = useFormMethods;
  const formWatch = watch([
    "first_name",
    "middle_name",
    "last_name",
    "gender",
    "birth_year",
    "mother_maiden_first_name",
    "mother_maiden_last_name",
  ]) || [];

  const noMiddleNameCheck = watch("no_middle_name");
  const hasEmptyFields = useMemo(() => {
    return formWatch.some((field, index) => {
      const fieldNames = [
        "first_name",
        "middle_name",
        "last_name",
        "gender",
        "birth_year",
        "mother_maiden_first_name",
        "mother_maiden_last_name",
      ];
      const fieldName = fieldNames[index];
      if (fieldName === "middle_name" && noMiddleNameCheck) { return false; }
      return !field || field === "";
    });
  }, [formWatch, noMiddleNameCheck]);

  const onSubmit: SubmitHandler<iLogInCredentialsForm> = async (data) => {
    const loginCredentialsData = {
      first_name: data.first_name,
      last_name: data.last_name,
      gender: String(data.gender.value),
      birth_year: data.birth_year,
      mother_maiden_first_name: data.mother_maiden_first_name,
      mother_maiden_last_name: data.mother_maiden_last_name,
    };
    const response = await validateLoginCredentials({ loginData: loginCredentialsData });
    //console.log("response: ", response);
    if (response) {
      setEmailAddress(response.email);
      setMaskedEmailAddress(response.masked_email);
      setRenderPage(1);
    } else {
      setEmailAddress("");
      setMaskedEmailAddress("");
    }
  };

  const firstNameField: MNFormInputProps = {
    label: "First Name",
    name: "first_name",
    type: "text",
    placeholder: "Enter First Name",
    showRequiredMarker: true,
    rules: {
      required: "This field is required.",
    },
  };
  const middleNameField: MNFormInputProps = {
    label: "Middle Name",
    name: "middle_name",
    type: "text",
    placeholder: "Enter Middle Name",
    showRequiredMarker: true,
    disabled: noMiddleNameCheck,
    rules: {
      required: noMiddleNameCheck ? false : "This field is required.",
    },
  };
  const noMiddleNameField: MNFormCheckboxProps = {
    label: `No Middle Name`,
    name: "no_middle_name",
    className: "ion-no-padding ion-no-margin",
  };
  const lastNameField: MNFormInputProps = {
    label: "Last Name",
    name: "last_name",
    type: "text",
    placeholder: "Enter Last Name",
    showRequiredMarker: true,
    rules: {
      required: "This field is required.",
    },
  };
  const extensionNameField: MNFormInputProps = {
    label: "Extension / Suffix",
    name: "extension_name",
    type: "text",
    showOptionalMarker: true,
    placeholder: "Jr., Sr., I, II, III, etc.",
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
    name: "birth_year",
    type: "number",
    placeholder: "Enter Year of Birth",
    showRequiredMarker: true,
    rules: {
      required: "This field is required.",
    },
  };
  const mothersFirstNameField: MNFormInputProps = {
    label: "Mother's Maiden First Name",
    name: "mother_maiden_first_name",
    type: "text",
    showRequiredMarker: true,
    placeholder: "Enter Mother's Maiden First Name",
    rules: {
      required: "This field is required.",
    },
  };
  const mothersLastNameField: MNFormInputProps = {
    label: "Mother's Maiden Last Name",
    name: "mother_maiden_last_name",
    type: "text",
    showRequiredMarker: true,
    placeholder: "Enter Mother's Maiden Last Name",
    rules: {
      required: "This field is required.",
    },
  };

  return (
    <div className={`login-credentials-form-contents ${breakpoint}`}>
      <div className="login-form-credentials-card mn-card secondary mn-border-color">
        <div className="form-title-desc dark">
          <div className="form-title">{`Can't Login?`}</div>
          <div className="su-note-box">
            <IonLabel className="su-note">
              Enter your credentials to identify your existing account and receive an OTP at your registered email address.
            </IonLabel>
          </div>
        </div>

        <div className="form-fields">
          <FormProvider {...useFormMethods}>
            <div className="form-fields-checkbox">
              <MNFormCheckbox {...noMiddleNameField} />
            </div>
            <div className="form-fields-title"> Member Details </div>
            <div className="form-fields-content">
              <div className="form-fields-content column">
                <MNFormInput {...firstNameField} />
                <MNFormInput {...lastNameField} />
                <MNFormSelectInput {...genderField} />
              </div>
              <div className="form-fields-content column">
                <MNFormInput {...middleNameField} />
                <MNFormInput {...extensionNameField} />
                <MNFormInput {...birthYearField} />
              </div>
            </div>
            
            <div className="form-fields-title"> Mother's Maiden Name </div>
            <div className="form-fields-content">
              <div className="form-fields-content column">
                <MNFormInput {...mothersFirstNameField} />
                <MNFormInput {...mothersLastNameField} />
              </div>
            </div>

            <div className="submit-btn">
              <MNButton
                className="login-credentials-btn-back"
                color={"fill"}
                onClick={() => goTo(ROUTES_URL.logIn)}
                isFormComponent
              >
                Cancel
              </MNButton>
              <MNButton
                className="contact-btn-submit"
                disabled={hasEmptyFields}
                onClick={ handleSubmit((data) => {
                  onSubmit(data)
                  goTo(ROUTES_URL.logIn)
                })}
                isFormComponent
              >
                Submit
              </MNButton>
            </div>
          </FormProvider>
        </div>
      </div>
    </div>
  );
}

export default LoginCredentialsForm