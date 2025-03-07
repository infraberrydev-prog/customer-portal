import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "../../../../utils/global";
import "./Summary.scss";
import {
  SuccessStarsIcon,
  SummaryIcon,
  DownloadIcon,
  FileIcon,
} from "../../../../assets";
import { FC, useEffect, useState } from "react";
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
import { RENDER_KPP_PAGE } from "pages/Landing/MemberKppSignUp/config";
import { useMNDialogStore } from "../../../../components/MNDialog/store";
import ConsentDialog from "../ConsentDialog/ConsentDialog";
import { useNavigateAnimation } from "../../../../utils/hooks/useNavigateAnimation";
import ROUTES_URL from "../../../../routes/constants/routes";
import BeneficiaryIdentification from "./BeneficiaryIdentification";
import PersonalInformation from "./PersonalInformation";
import QRInformation from "./QRInformation";
import ContactInformation from "./ContactInformation";
import { useAuthStore } from "stores/global/auth";
import { useInitAuthUser } from "../../../../utils/hooks/useInitAuthUser";
// import { Document, Page } from 'react-pdf';

export interface iSummaryForm {
  isAgreeConsent: boolean;
}

export const TextValuePair: FC<{
  text: string;
  value: string;
  className?: string;
}> = ({ text, value, className }) => {
  return (
    <div className={`mn-flex column`}>
      <IonLabel className={`mn-ellipsis pair text ${className}`}>
        {text}
      </IonLabel>
      <IonLabel
        className={`mn-ellipsis pair value ${
          isEmpty(value) && "empty"
        } ${className}`}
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
/*
  const [ authUser, userKppProfile, setUserKppProfile ] = useAuthStore(
    (store) => 
      [store.authUser,
       store.userKppProfile,
       store.setUserKppProfile
      ], 
    shallow); // this is for from member registration (need authenticated)
  //const isKPPMember = authUser && userKppProfile;
  */
  const [ authUser, userKppProfile ] = useAuthStore(
    (store) => 
      [store.authUser,
       store.userKppProfile,
       store.setUserKppProfile
      ], 
    shallow); // this is for from member registration (need authenticated)
  console.log("summary profile: ", userKppProfile);

  const { handleRefetchUserData } = useInitAuthUser();

  const { showDialog } = useMNDialogStore();
  const { goTo } = useNavigateAnimation();

  const [setRenderPage, kppFormValues, isSuccess, resetSignUp] = useSignUpStore(
    (store) => [
      store.setRenderPage,
      store.kppFormValues,
      store.isSuccess,
      store.resetSignUp,
    ],
    shallow
  );
  const { handleSubmit, watch } = useFormMethods;
  const breakpoint = useBreakpoint();
  const [agreeConsentLabel, setAgreeConnsentLabel] = useState<string>("");

  useEffect(
    () =>
      setAgreeConnsentLabel(
        kppFormValues?.philhealth_id
          ? "(REQUIRED) I confirm that I agree to the"
          : "I agree to the"
      ),
    [kppFormValues?.philhealth_id]
  );

  const agreeConsentField: MNFormCheckboxProps = {
    label: `${agreeConsentLabel} <span class="highlight-text">Terms & Conditions</span> and <span class="highlight-text">Privacy Policy</span>.`,
    name: "isAgreeConsent",
    className: "ion-no-padding ion-no-margin",
  };

  const watchAgree = watch("isAgreeConsent");

  const isFormValid = !!watchAgree;

  const onSubmit: SubmitHandler<iSummaryForm> = () => {

    showDialog({ dialogComponent: <ConsentDialog />, hideCloseBtn: true });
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
              {kppFormValues?.philhealth_id
                ? "Present the QR below to verify your registration."
                : "A verification email will be sent to confirm your registration."}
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

      {isSuccess && kppFormValues?.philhealth_id ? (
        <QRInformation />
      ) : !isSuccess ? (
        <PersonalInformation />
      ) : (
        <PersonalInformation />
      )}

      <ContactInformation />

      {kppFormValues?.philhealth_id && <BeneficiaryIdentification />}

      {!isSuccess && (
        <div className="fields-container box">
          {kppFormValues?.philhealth_id && (
            <div className="consent-content">
              <IonLabel className="field-title">
                Certification and Consent for Data Processing and FPE
                Declaration
              </IonLabel>
              <div className="field-desc">
                By completing and submitting this{" "}
                <strong>PhilHealth Konsulta Registration Form</strong>, I hereby
                certify that I did not avail of FPE in other KPP. Moreover, I
                grant my free and voluntary consent to the collection,
                transmission and processing of my personal data and health
                records to PhilHealth for the purpose of paying and monitoring
                the provider for the Konsulta benefit in accordance with
                Republic Act No. 10173, otherwise known as the “Data Privacy Act
                of 2012”.
              </div>
            </div>
          )}
          <div className="consent-chk-box">
            <FormProvider {...useFormMethods}>
              <MNFormCheckbox {...agreeConsentField} />
            </FormProvider>
          </div>
        </div>
      )}
      {/* here is the buttons to download and print pdf hide it for the meantime */}
      {isSuccess && kppFormValues?.philhealth_id && false && (
        <div className="other-action-btn">
          <MNButton fill="outline" color="primary" onClick={() => {}}>
            <DownloadIcon /> Download
          </MNButton>
          <MNButton fill="outline" color="primary" onClick={() => {}}>
            <FileIcon /> Print
          </MNButton>
        </div>
      )}

      <div className={`summary-action-btns ${isSuccess && "column"}`}>
        {isSuccess ? (
          <>
            <MNButton
              onClick={() => {
                if (authUser) {
                  {/*setUserKppProfile(kppFormValues);*/} {/* To fix: check API call*/}
                  handleRefetchUserData();
                }
                goTo(authUser ? ROUTES_URL.home.index : ROUTES_URL.logIn);
                resetSignUp();
              }}
              disabled={!isFormValid}
            >
              {authUser ? "Back to Mediflex" : "Login to Mediflex"}
            </MNButton>
            {!authUser && (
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
            )}
          </>
        ) : (
          <>
            <MNButton
              fill="outline"
              color="primary"
              onClick={() => {
                const renderPage = authUser ? RENDER_KPP_PAGE : RENDER_PAGE;
                setRenderPage(
                  kppFormValues?.philhealth_id
                    ? renderPage.kppForm
                    : RENDER_PAGE.signUp
                );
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
