import { IonLabel } from "@ionic/react";
import { shallow } from "zustand/shallow";
import "./SignUpForm.scss";
import { useBreakpoint } from "../../../../utils/global";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import ContactInformation from "./ContactInformation";
import PersonalInformation from "./PersonalInformation";
import { MNButton } from "../../../../components/MNButton/MNButton";
import ROUTES_URL from "../../../../routes/constants/routes";
import { useNavigateAnimation } from "../../../../utils/hooks/useNavigateAnimation";
import {
  MNFormRadioBox,
  MNFormRadioBoxProps,
} from "components/forms/MNFormRadioBox/MNFormRadioBox";
import { useEffect } from "react";
import { useSignUpStore } from "../useSignUpStore";
import { RENDER_PAGE } from "../config";
import { isNull } from "lodash";
import { iSearchSelectOptions } from "../../../../components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import { iSelectOptions } from "../../../../components/forms/MNFormSelectInput/MNFormSelectInput";

export interface iSignUpForm {
  firstName: string;
  lastName: string;
  middleName?: string;
  extensionName?: string;
  gender: iSelectOptions;
  streetAddress: string;
  municipalityCity: iSelectOptions | null;
  province: iSearchSelectOptions;
  zipCode?: string;
  emailAddress: string;
  contactNumber: string;
  kppSignUp: string;
  mediflexSignUp: boolean;
  dateOfBirth: number;
}

const SignUpForm = () => {
  const breakpoint = useBreakpoint();
  const [setSignUpFormValues, setRenderPage, signUpFormValues] = useSignUpStore(
    (store) => [
      store.setSignUpFormValues,
      store.setRenderPage,
      store.signUpFormValues,
    ],
    shallow
  );
  const { goTo } = useNavigateAnimation();
  const useFormMethods = useForm<iSignUpForm>({
    mode: "onChange",
    reValidateMode: "onChange",
  });
  const { handleSubmit, watch, reset } = useFormMethods;

  const renderLink = `
    <a
      class="kpp-text"
      onclick="event.preventDefault(); event.stopPropagation(); window.open('https://www.philhealth.gov.ph/konsulta/', '_blank');"
    >
      PhilHealth Konsulta
    </a>
  `;

  const signupConcentField: MNFormRadioBoxProps = {
    radioOption: [
      {
        label: `Yes, I would like to sign up as a ${renderLink} member.`,
        key: "kppSignUp",
        value: "yes",
      },
      {
        label: `No, thanks. I only want to sign up as a MediFlex customer.`,
        key: "mediflexSignUp",
        value: "no",
      },
    ],
    label: "",
    name: "kppSignUp",
    className: "ion-no-padding ion-no-margin signup-radio-group",
    rules: {
      required: "This field is required.",
    },
    showRequiredMarker: true,
  };

  const onSubmit: SubmitHandler<iSignUpForm> = (data) => {
    console.log("data --- ", data);
    try {
      setSignUpFormValues(data);
      setRenderPage(
        data.kppSignUp == "no" ? RENDER_PAGE.summary : RENDER_PAGE.kppForm
      );
    } catch (error) {
      console.log("onSubmit -- ", error);
    }
  };

  // Watch all form fields
  const formValues = watch();
  // Check if all required fields have values
  const isFormValid =
    formValues.firstName &&
    formValues.lastName &&
    formValues.gender &&
    formValues.streetAddress &&
    formValues.municipalityCity &&
    formValues.province &&
    formValues.emailAddress &&
    formValues.contactNumber &&
    formValues.kppSignUp;

  useEffect(() => {
    if (isNull(signUpFormValues)) {
      reset();
    }
  }, [signUpFormValues]);

  return (
    <div
      className={`sign-up-form-card ${breakpoint} mn-card secondary mn-bd-color`}
    >
      <div className="form-header-cntr">
        <IonLabel className="su-title">Sign Up</IonLabel>
        <IonLabel className="su-description">
          Enter your credentials to sign up
        </IonLabel>
      </div>
      <div className="su-note-box">
        <IonLabel className="su-note">
          <b>Note:</b> Closing or refreshing the browser will clear all the
          information you have entered.
        </IonLabel>
      </div>
      <FormProvider {...useFormMethods}>
        <PersonalInformation />
        <ContactInformation />
        <div className="fields-container">
          <IonLabel className="field-title">
            PhilHealth Konsulta Registration
          </IonLabel>
          <IonLabel className="field-text">
            Select an option below to proceed{" "}
            <span className="required">*</span>
          </IonLabel>
          <MNFormRadioBox {...signupConcentField} />
        </div>
        <MNButton
          className="contact-btn-submit"
          disabled={!isFormValid}
          onClick={handleSubmit(onSubmit)}
        >
          Next
        </MNButton>
        <div className="mn-policies-container text-center dark">
          Already a MediFlex member?{" "}
          <span
            className="highlight-text"
            onClick={() => {
              goTo(ROUTES_URL.logIn);
            }}
          >
            Log In
          </span>
        </div>
      </FormProvider>
    </div>
  );
};

export default SignUpForm;
