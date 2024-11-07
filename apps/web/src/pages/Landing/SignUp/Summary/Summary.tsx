import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "../../../../utils/global";
import "./Summary.scss";
import { SuccessStarsIcon, SummaryIcon } from "../../../../assets";
import { FC } from "react";
import { isEmpty } from "lodash";
import {
  MNFormCheckbox,
  MNFormCheckboxProps,
} from "../../../../components/forms/MNFormCheckbox/MNFormCheckbox";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { MNButton } from "../../../../components/MNButton/MNButton";
import { useSignUpStore } from "../useSignUpStore";
import { shallow } from "zustand/shallow";
import { RENDER_PAGE } from "../config";
import { useMNDialogStore } from "../../../../components/MNDialog/store";
import ConsentDialog from "../ConsentDialog/ConsentDialog";
import { useNavigateAnimation } from "../../../../utils/hooks/useNavigateAnimation";
import ROUTES_URL from "../../../../routes/constants/routes";

export interface iSummaryForm {
  isAgreeConsent: boolean;
}

const TextValuePair: FC<{
  text: string;
  value: string;
  className?: string;
}> = ({ text, value, className }) => {
  return (
    <div className={`mn-flex column`}>
      <IonLabel className={`pair text mn-ellipsis ${className}`}>
        {text}
      </IonLabel>
      <IonLabel
        className={`pair value ${
          isEmpty(value) && "empty"
        } mn-ellipsis ${className}`}
      >
        {!isEmpty(value) ? value : "N/A"}
      </IonLabel>
    </div>
  );
};

const Summary = () => {
  const useFormMethods = useForm<iSummaryForm>({
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const { showDialog } = useMNDialogStore();
  const { goTo } = useNavigateAnimation();

  const [setRenderPage, signUpFormValues, isSuccess, resetSignUp] =
    useSignUpStore(
      (store) => [
        store.setRenderPage,
        store.signUpFormValues,
        store.isSuccess,
        store.resetSignUp,
      ],
      shallow
    );
  const { handleSubmit, watch } = useFormMethods;
  const breakpoint = useBreakpoint();

  const agreeConsentField: MNFormCheckboxProps = {
    label: `I agree to the <span class="highlight-text">Terms & Conditions</span> and <span class="highlight-text">Privacy Policy</span>.`,
    name: "isAgreeConsent",
    className: "ion-no-padding ion-no-margin",
  };

  const watchAgree = watch("isAgreeConsent");

  const isFormValid = !!watchAgree;

  const onSubmit: SubmitHandler<iSummaryForm> = (data) => {
    console.log("sumamry - data -- ", data);
    showDialog({ dialogComponent: <ConsentDialog /> });
  };
  return (
    <div
      className={`sign-up-summary-card ${breakpoint} mn-card secondary mn-bd-color`}
    >
      <div className="form-header-cntr">
        {isSuccess ? (
          <>
            <SuccessStarsIcon />
            <IonLabel className="su-title">Successfully registered!</IonLabel>
            <IonLabel className="su-description">
              A verification email will be sent to confirm your registration.
            </IonLabel>
          </>
        ) : (
          <>
            <SummaryIcon />
            <IonLabel className="su-title">Summary</IonLabel>
            <IonLabel className="su-description">
              Please ensure all your details are correct before submitting.
            </IonLabel>
          </>
        )}
      </div>
      {!isSuccess && (
        <div className="su-note-box">
          <IonLabel className="su-note">
            <b>Note:</b> Closing or refreshing the browser will clear all the
            information you have entered.
          </IonLabel>
        </div>
      )}

      <div className="fields-container">
        <IonLabel className="field-title">Personal Information</IonLabel>
        <div className="field-row">
          <TextValuePair
            text="First Name"
            value={signUpFormValues?.firstName ?? ""}
          />
          <TextValuePair
            text="Middle Name"
            value={signUpFormValues?.middleName ?? ""}
          />
          <TextValuePair
            text="Last Name"
            value={signUpFormValues?.lastName ?? ""}
          />
          <TextValuePair
            text="Suffix"
            value={signUpFormValues?.extensionName ?? ""}
          />
        </div>
      </div>
      <div className="fields-container">
        <IonLabel className="field-title">Contact Information</IonLabel>
        <div className="field-row">
          <TextValuePair
            text="Street Address"
            value={signUpFormValues?.streetAddress ?? ""}
          />
          <TextValuePair
            text="Province"
            value={signUpFormValues?.province ?? ""}
          />
          <TextValuePair
            text="Municipality / City"
            value={signUpFormValues?.municipalityCity ?? ""}
          />
          <TextValuePair
            text="ZIP Code"
            value={signUpFormValues?.zipCode ?? ""}
          />
        </div>
        <div className="field-row">
          <TextValuePair
            text="Email Address"
            value={signUpFormValues?.emailAddress ?? ""}
            className="long-input"
          />
          <TextValuePair
            text="Contact Number"
            value={signUpFormValues?.contactNumber ?? ""}
            className="long-input"
          />
        </div>
      </div>
      {!isSuccess && (
        <div className="field-row box">
          <FormProvider {...useFormMethods}>
            <MNFormCheckbox {...agreeConsentField} />
          </FormProvider>
        </div>
      )}
      <div className={`summary-action-btns ${isSuccess && "column"}`}>
        {isSuccess ? (
          <>
            <MNButton
              onClick={() => {
                goTo(ROUTES_URL.logIn);
                resetSignUp();
              }}
              disabled={!isFormValid}
            >
              Login to MediFlex
            </MNButton>
            <MNButton
              fill="clear"
              color="medium"
              onClick={() => {
                setRenderPage(RENDER_PAGE.signUp);
                resetSignUp();
              }}
            >
              Back to Sign Up
            </MNButton>
          </>
        ) : (
          <>
            <MNButton
              fill="outline"
              color="primary"
              onClick={() => {
                setRenderPage(RENDER_PAGE.signUp);
              }}
            >
              Previous
            </MNButton>
            <MNButton onClick={handleSubmit(onSubmit)} disabled={!isFormValid}>
              Submit
            </MNButton>
          </>
        )}
      </div>
    </div>
  );
};

export default Summary;
