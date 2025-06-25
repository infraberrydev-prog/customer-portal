import "./LoginCredentialsForm.scss";
import { useEffect, useMemo, useState } from "react";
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
  DEFAULT_NAME_PATTERN,
  DEFAULT_NUMBER_ONLY,
  DEFAULT_PATTERN,
  getMaxLengthValidationMsg,
  getMinLengthValidationMsg,
  SUFFIX_EXTN_PATTERN,
} from "utils/lib/validations";
import { validateLoginCredentials } from "services/auth";
import { useLoginStore } from "pages/Landing/LogIn/useLoginStore";
import { useLoginCredentialsStore } from "../useLoginCredentialsStore";
import {
  iExclusionFields,
  iFormSearchDropdownProps,
} from "../../../../types/Global/global";
import { alertCircleOutline } from "ionicons/icons";
import { useSubdomainValidator } from "utils/hooks/useSubdomainValidator";
import { useExclusionFieldsBySubdomain } from "utils/hooks/useExclusionFieldsBySubdomain";

export interface iLogInCredentialsForm {
  first_name: string;
  middle_name: string;
  last_name: string;
  extension_name?: string;
  gender: iFormSearchDropdownProps;
  birth_year: number;
  mother_maiden_first_name: string;
  mother_maiden_last_name: string;
  mobile_no: string;
}

interface LoginCredentialsData {
  first_name: string;
  middle_name: string;
  last_name: string;
  extension_name?: string;
  gender: string;
  birth_year: number;
  mother_maiden_first_name?: string;
  mother_maiden_last_name?: string;
  mobile_no?: string;
}

const LoginCredentialsForm = () => {
  const { goTo } = useNavigateAnimation();
  const { setEmailAddressDisplay } = useLoginStore();
  const { setEmailAddress, setRenderPage } = useLoginCredentialsStore();
  const [notVerified, setNotVerified] = useState<boolean>(false);
  const breakpoint = useBreakpoint();
  const { hostNamePrefix, validSubDomain } = useSubdomainValidator();
  const excludedFields: iExclusionFields | null =
    useExclusionFieldsBySubdomain();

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
      mobile_no: "",
    },
  });
  const { handleSubmit, watch } = useFormMethods;

  const formValues = watch();
  const isFormValid =
    formValues.first_name &&
    formValues.middle_name &&
    formValues.last_name &&
    formValues.gender &&
    formValues.birth_year &&
    (!excludedFields?.motherMaidenName
      ? formValues.mother_maiden_first_name
      : true) &&
    (!excludedFields?.motherMaidenName
      ? formValues.mother_maiden_last_name
      : true) &&
    (!excludedFields?.mobileNumber ? formValues.mobile_no : true);

  const onSubmit: SubmitHandler<iLogInCredentialsForm> = async (data) => {
    const loginCredentialsData: LoginCredentialsData = {
      first_name: data.first_name,
      middle_name: data.middle_name || "N/A",
      last_name: data.last_name,
      gender: String(data.gender.value),
      birth_year: data.birth_year,
      mother_maiden_first_name: excludedFields?.motherMaidenName
        ? undefined
        : data.mother_maiden_first_name,
      mother_maiden_last_name: excludedFields?.motherMaidenName
        ? undefined
        : data.mother_maiden_last_name,
      mobile_no: excludedFields?.mobileNumber ? undefined : data.mobile_no,
      ...(data.extension_name?.trim()
        ? { extension_name: data.extension_name }
        : {}),
    };
    try {
      const response = await validateLoginCredentials({
        urlHostnameOrigin: hostNamePrefix,
        loginData: loginCredentialsData,
        ...(validSubDomain && { urlHostnameOrigin: hostNamePrefix }),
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
    maxlength: DEFAULT_MAX,
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      ...DEFAULT_NAME_PATTERN("First Name"),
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
    noInputChckDescription: "No Middle Name",
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      ...DEFAULT_PATTERN("Middle Name"),
    },
  };

  const lastNameField: MNFormInputProps = {
    label: "Last Name",
    name: "last_name",
    type: "text",
    placeholder: "Enter Last Name",
    showRequiredMarker: true,
    maxlength: DEFAULT_MAX,
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      ...DEFAULT_NAME_PATTERN("Last Name"),
    },
  };
  const extensionNameField: MNFormInputProps = {
    label: "Extension / Suffix",
    name: "extension_name",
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
      required: "Select a gender",
    },
  };
  const birthYearField: MNFormInputProps = {
    label: "Year of Birth",
    name: "birth_year",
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
  };

  const mothersFirstNameField: MNFormInputProps = {
    label: "Mother's Maiden First Name",
    name: "mother_maiden_first_name",
    type: "text",
    showRequiredMarker: true,
    placeholder: "Enter Mother's Maiden First Name",
    maxlength: DEFAULT_MAX,
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      ...DEFAULT_NAME_PATTERN("Mother's Maiden first name"),
    },
  };
  const mothersLastNameField: MNFormInputProps = {
    label: "Mother's Maiden Last Name",
    name: "mother_maiden_last_name",
    type: "text",
    showRequiredMarker: true,
    placeholder: "Enter Mother's Maiden Last Name",
    maxlength: DEFAULT_MAX,
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      ...DEFAULT_NAME_PATTERN("Mother's Maiden last name"),
    },
  };

  const mobileField: MNFormInputProps = {
    label: "Mobile Number",
    name: "mobile_no",
    type: "tel",
    showRequiredMarker: true,
    prefix: "+63",
    rules: {
      required: "This field is required",
      minLength: {
        value: 10,
        message: "Invalid mobile number",
      },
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
            No member matches the Name, Gender, Year of Birth, and Mother's
            Maiden Name.
          </IonLabel>
        </div>
      </div>
    ) : (
      <></>
    );
  }, [notVerified]);

  useEffect(() => {
    return () => {
      setNotVerified(false);
    };
  }, []);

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

          {!excludedFields?.mobileNumber && (
            <div className="cant-login-form-fields-content">
              <div className="cant-login-form-fields-content column">
                <div className="mn-flex gap-16 row">
                  <MNFormInput {...mobileField} />
                </div>
              </div>
            </div>
          )}

          {!excludedFields?.motherMaidenName && (
            <>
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
            </>
          )}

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
              disabled={!isFormValid}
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
