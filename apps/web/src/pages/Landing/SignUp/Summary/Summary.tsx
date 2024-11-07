import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "../../../../utils/global";
import "./Summary.scss";
import { SummaryIcon } from "../../../../assets";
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
  const [setRenderPage] = useSignUpStore(
    (store) => [store.setRenderPage],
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
  };
  return (
    <div
      className={`sign-up-summary-card ${breakpoint} mn-card secondary mn-bd-color`}
    >
      <div className="form-header-cntr">
        <SummaryIcon />
        <IonLabel className="su-title">Summary</IonLabel>
        <IonLabel className="su-description">
          Please ensure all your details are correct before submitting.
        </IonLabel>
      </div>
      <div className="su-note-box">
        <IonLabel className="su-note">
          <b>Note:</b> Closing or refreshing the browser will clear all the
          information you have entered.
        </IonLabel>
      </div>

      <div className="fields-container">
        <IonLabel className="field-title">Personal Information</IonLabel>
        <div className="field-row">
          <TextValuePair text="First Name" value="" />
          <TextValuePair text="Middle Name" value="" />
          <TextValuePair text="Last Name" value="" />
          <TextValuePair text="Suffix" value="" />
        </div>
      </div>
      <div className="fields-container">
        <IonLabel className="field-title">Contact Information</IonLabel>
        <div className="field-row">
          <TextValuePair text="Street Address" value="" />
          <TextValuePair text="Province" value="" />
          <TextValuePair text="Municipality / City" value="" />
          <TextValuePair text="ZIP Code" value="" />
        </div>
        <div className="field-row">
          <TextValuePair text="Email Address" value="" className="long-input" />
          <TextValuePair
            text="Contact Number"
            value=""
            className="long-input"
          />
        </div>
      </div>
      <div className="field-row box">
        <FormProvider {...useFormMethods}>
          <MNFormCheckbox {...agreeConsentField} />
        </FormProvider>
      </div>
      <div className="summary-action-btns">
        <MNButton
          fill="outline"
          isFormComponent
          color="primary"
          onClick={() => {
            setRenderPage(RENDER_PAGE.signUp);
          }}
        >
          Previous
        </MNButton>
        <MNButton
          isFormComponent
          onClick={handleSubmit(onSubmit)}
          disabled={!isFormValid}
        >
          Submit
        </MNButton>
      </div>
    </div>
  );
};

export default Summary;
