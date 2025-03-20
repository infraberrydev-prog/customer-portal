import "./LoginCredentialsForm.scss";
import { useMemo, useState } from "react";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { IonLabel, IonIcon } from "@ionic/react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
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
import { validateLoginCredentials } from "services/auth";
import { useLoginStore } from "pages/Landing/LogIn/useLoginStore";
import { useLoginCredentialsStore } from "../useLoginCredentialsStore";
import { iFormSearchDropdownProps } from "../../../../types/Global/global";
import { alertCircleOutline } from "ionicons/icons";

export interface iLogInCredentialsForm {
  first_name: string;
  middle_name: string;
  last_name: string;
  extension_name?: string;
  gender: iFormSearchDropdownProps;
  birth_year: number;
  mother_maiden_first_name: string;
  mother_maiden_last_name: string;
}

interface LoginCredentialsData {
  first_name: string;
  middle_name: string;
  last_name: string;
  extension_name?: string;
  gender: string;
  birth_year: number;
  mother_maiden_first_name: string;
  mother_maiden_last_name: string;
}

const LoginCredentialsForm = () => {
  const { goTo } = useNavigateAnimation();
  const { setEmailAddressDisplay } = useLoginStore();
  const { setEmailAddress, setRenderPage } = useLoginCredentialsStore();
  const [notVerified, setNotVerified] = useState<boolean>(false);
  const breakpoint = useBreakpoint();

  const useFormMethods = useForm<iLogInCredentialsForm>({
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      first_name: "",
      middle_name: "",
      last_name: "",
      extension_name: "",
      gender: undefined,
      birth_year: undefined,
      mother_maiden_first_name: "",
      mother_maiden_last_name: "",
    },
  });
  const { handleSubmit, watch } = useFormMethods;
  const formWatch =
    watch([
      "first_name",
      "middle_name",
      "last_name",
      "gender",
      "birth_year",
      "mother_maiden_first_name",
      "mother_maiden_last_name",
    ]) || [];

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
      if (fieldName === "middle_name") {
        return false;
      }
      if (typeof field === "object" && field !== null) {
        return !field.value;
      }
      return !field || field === "";
    });
  }, [formWatch]);

  const onSubmit: SubmitHandler<iLogInCredentialsForm> = async (data) => {
    const loginCredentialsData: LoginCredentialsData = {
      first_name: data.first_name,
      middle_name: data.middle_name || "N/A",
      last_name: data.last_name,
      gender: String(data.gender.value),
      birth_year: data.birth_year,
      mother_maiden_first_name: data.mother_maiden_first_name,
      mother_maiden_last_name: data.mother_maiden_last_name,
      ...(data.extension_name?.trim() ? { extension_name: data.extension_name } : {}),
    };
    try {
      const response = await validateLoginCredentials({
        loginData: loginCredentialsData,
      });
      //console.log("can't login response: ", response);
      if (response) {
        setEmailAddress(response.email);
        setEmailAddressDisplay(response.masked_email);
        setRenderPage(1);
      } else {
        setEmailAddress("");
        setEmailAddressDisplay("");
      }
    } catch (error) {
      console.log("error -- ", error);
      setNotVerified(true);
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

  const errorBanner = useMemo(() => {
    return notVerified ? (
      <div className="login-warning">
        <div className="warning-msg mn-flex row item-center gap-16">
          <IonIcon
            src={alertCircleOutline}
            color="danger"
            className="warning-icon"
            size={"large"}
          />
          <IonLabel>
            No member matches the Name, Gender, Year of Birth, and Mother's Maiden Name.
          </IonLabel>
        </div>
      </div>
    ) : (
      <></>
    );
  }, [notVerified]);
  console.log("not verified: ", notVerified);

  return (
    <div
      className={`login-credentials-form-contents ${breakpoint} mn-card secondary mn-border-color ${notVerified ? "error-visible" : ""}`}
    >
      <div className="form-title-desc dark">
        <div className="form-title">{`Can't Login?`}</div>
        <div className="su-note-box">
          <IonLabel className="su-note">
            Enter your credentials to identify your existing account and receive
            an OTP at your registered email address.
          </IonLabel>
        </div>
        {errorBanner}
      </div>

      <div className="cant-login-form-fields">
        <FormProvider {...useFormMethods}>
          <div className="cant-login-form-fields-title"> Member Details </div>
          <div className="cant-login-form-fields-content">
            <div className="mn-flex gap-16 row">
              <MNFormInput {...firstNameField} />
              <MNFormInput {...middleNameField} />
            </div>
            <div className="mn-flex gap-16 row">
              <MNFormInput {...lastNameField} />
              <MNFormInput {...extensionNameField} />
            </div>
            <div className="mn-flex gap-16 row">
              <MNFormSelectInput {...genderField} />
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
              onClick={() => goTo(ROUTES_URL.logIn)}
              isFormComponent
            >
              Cancel
            </MNButton>
            <MNButton
              className="contact-btn-submit"
              disabled={hasEmptyFields}
              onClick={handleSubmit(onSubmit)}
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