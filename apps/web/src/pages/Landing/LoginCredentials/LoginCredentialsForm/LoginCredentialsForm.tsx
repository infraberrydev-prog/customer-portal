import "./LoginCredentialsForm.scss";
import { FC, useEffect, useMemo, useState } from "react";
import { IonLabel, IonIcon } from "@ionic/react";
import { alertCircleOutline } from "ionicons/icons";
import {
  iExclusionFields,
  iFormSearchDropdownProps,
} from "types/Global/global";
import { iHandleSubmitForm } from "../type";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
import { useExclusionFieldsBySubdomain } from "utils/hooks/useExclusionFieldsBySubdomain";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { AxiosError } from "axios";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { LoginCredentialsData } from "types/User/users";
import { MemberInfoFormProps } from "utils/forms/memberInfo";
import { MNButton } from "components/MNButton/MNButton";
import { MNFormSelectInput } from "components/forms/MNFormSelectInput/MNFormSelectInput";
import { MNFormInput } from "components/forms/MNFormInput/MNFormInput";
import ROUTES_URL from "routes/constants/routes";

export interface iLogInCredentialsForm {
  firstName: string;
  middleName: string;
  lastName: string;
  suffix?: string;
  gender: iFormSearchDropdownProps;
  birthYear: number;
  motherMaidenFirstName: string;
  motherMaidenLastName: string;
  mobileNumber: string;
}

interface iLoginCredentialsFormProps {
  handleSubmitForm: iHandleSubmitForm;
}

const LoginCredentialsForm: FC<iLoginCredentialsFormProps> = ({
  handleSubmitForm,
}) => {
  const { goTo } = useNavigateAnimation();
  const [errorMsg, setErrorMsg] = useState<null | string>(null);
  const breakpoint = useBreakpoint();
  const excludedFields: iExclusionFields | null =
    useExclusionFieldsBySubdomain();

  const useFormMethods = useForm<iLogInCredentialsForm>({
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      firstName: "",
      middleName: "",
      lastName: "",
      suffix: "",
      gender: undefined,
      birthYear: undefined,
      motherMaidenFirstName: "",
      motherMaidenLastName: "",
      mobileNumber: "",
    },
  });
  const { handleSubmit, watch } = useFormMethods;
  const memberFormProps = MemberInfoFormProps();

  const formValues = watch();
  const isFormValid =
    formValues.firstName &&
    formValues.middleName &&
    formValues.lastName &&
    formValues.gender &&
    formValues.birthYear &&
    (!excludedFields?.motherMaidenName
      ? formValues.motherMaidenFirstName
      : true) &&
    (!excludedFields?.motherMaidenName
      ? formValues.motherMaidenLastName
      : true) &&
    (!excludedFields?.mobileNumber ? formValues.mobileNumber : true);

  const onSubmit: SubmitHandler<iLogInCredentialsForm> = async (data) => {
    const loginCredentialsData: LoginCredentialsData = {
      first_name: data.firstName,
      middle_name: data.middleName || "N/A",
      last_name: data.lastName,
      gender: String(data.gender.value),
      birth_year: data.birthYear,
      mother_maiden_first_name: excludedFields?.motherMaidenName
        ? undefined
        : data.motherMaidenFirstName,
      mother_maiden_last_name: excludedFields?.motherMaidenName
        ? undefined
        : data.motherMaidenLastName,
      mobile_no: excludedFields?.mobileNumber ? undefined : data.mobileNumber,
      ...(data.suffix?.trim()
        ? { extension_name: data.suffix }
        : {}),
    };
    try {
      await handleSubmitForm(loginCredentialsData);
    } catch (error) {
      const respErrorMsg = getApiErrorMsg(error as AxiosError);
      setErrorMsg(respErrorMsg);
    }
  };

  const errorBanner = useMemo(() => {
    return errorMsg ? (
      <div className="login-warning">
        <div className="warning-msg mn-flex row item-center gap-16">
          <IonIcon
            src={alertCircleOutline}
            color="danger"
            className="warning-icon"
            size={"large"}
          />
          <IonLabel>{errorMsg}</IonLabel>
        </div>
      </div>
    ) : (
      <></>
    );
  }, [errorMsg]);

  useEffect(() => {
    return () => {
      setErrorMsg(null);
    };
  }, []);

  return (
    <div
      className={`login-credentials-form-contents ${breakpoint} mn-card secondary mn-border-color ${
        errorMsg ? "error-visible" : ""
      }`}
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
              <MNFormInput {...memberFormProps.firstNameField} />
              <MNFormInput {...memberFormProps.middleNameField} />
            </div>
            <div className="mn-flex gap-16 row">
              <MNFormInput {...memberFormProps.lastNameField} />
              <MNFormInput {...memberFormProps.extensionNameField} />
            </div>
            <div className="mn-flex gap-16 row">
              <MNFormSelectInput {...memberFormProps.genderField} />
              <MNFormInput {...memberFormProps.birthYearField} />
            </div>
          </div>

          {!excludedFields?.mobileNumber && (
            <div className="cant-login-form-fields-content">
              <div className="cant-login-form-fields-content column">
                <div className="mn-flex gap-16 row">
                  <MNFormInput {...memberFormProps.mobileNumberField} />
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
                  <MNFormInput {...memberFormProps.motherFirstNameField} />
                  <MNFormInput {...memberFormProps.motherLastNameField} />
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
