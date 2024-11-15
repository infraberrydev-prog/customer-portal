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
  MNFormCheckbox,
  MNFormCheckboxProps,
} from "../../../../components/forms/MNFormCheckbox/MNFormCheckbox";
import { useEffect } from "react";
import { useSignUpStore } from "../useSignUpStore";
import { RENDER_PAGE } from "../config";
import { isNull } from "lodash";

export interface iSignUpForm {
  firstName: string;
  lastName: string;
  middleName?: string;
  extensionName?: string;
  gender: string;
  streetAddress: string;
  municipalityCity: string;
  province: string;
  zipCode?: string;
  emailAddress: string;
  contactNumber: string;
  kppSignUp?: boolean;
  mediflexSignUp: boolean;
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
  const { handleSubmit, watch, setValue, formState, reset } = useFormMethods;

  const kppSignUpField: MNFormCheckboxProps = {
    label: `Yes, I would like to sign up as a <span class="kpp-text">PhilHealth Konsulta</span> member.`,
    name: "kppSignUp",
    className: "ion-no-padding ion-no-margin",
  };

  const mediflexSignUpField: MNFormCheckboxProps = {
    label: `No, thanks. I only want to sign up as a MediFlex customer.`,
    name: "mediflexSignUp",
    className: "ion-no-padding ion-no-margin",
  };

  const onSubmit: SubmitHandler<iSignUpForm> = (data) => {
    console.log("data --- ", data);
    try {
      setSignUpFormValues(data);
      if (data.mediflexSignUp) {
        setRenderPage(RENDER_PAGE.summary);
      } else if (data.kppSignUp) {
        setRenderPage(RENDER_PAGE.KPPForm);
      }
    } catch (error) {
      console.log("onSubmit -- ", error);
    }
  };

  const watchKppSignUp = watch("kppSignUp");
  const watchMediflexSignUp = watch("mediflexSignUp");

  useEffect(() => {
    if (watchKppSignUp === undefined) return;
    setValue("kppSignUp", watchKppSignUp);
    setValue("mediflexSignUp", !watchKppSignUp);
  }, [watchKppSignUp]);

  useEffect(() => {
    if (watchMediflexSignUp === undefined) return;
    setValue("kppSignUp", !watchMediflexSignUp);
    setValue("mediflexSignUp", watchMediflexSignUp);
  }, [watchMediflexSignUp]);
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
    (formValues.mediflexSignUp || formValues.kppSignUp);

  console.log("formState --- ", formState, formState.defaultValues);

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
          <div className="field-row box">
            <MNFormCheckbox {...kppSignUpField} />
          </div>
          <div className="field-row box">
            <MNFormCheckbox {...mediflexSignUpField} />
          </div>
        </div>
        <MNButton
          className="contact-btn-submit"
          disabled={!isFormValid}
          onClick={handleSubmit(onSubmit)}
        >
          Next
        </MNButton>
        <div className="mn-policies-container text-center dark">
          Don't have an account?{" "}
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
