import "./MNVerifyConsent.scss";
import { UseFormReturn, FieldValues } from "react-hook-form";
import { IonLabel } from "@ionic/react";
import { MNFormCheckbox, MNFormCheckboxProps } from "components/forms/MNFormCheckbox/MNFormCheckbox";
import { FormProvider } from "react-hook-form";
import { MAIN_WEB_URL } from "routes/constants/routes";

interface MNVerifyConsentProps<T extends FieldValues> {
  useFormMethods: UseFormReturn<T>;
}

const MNVerifyConsent = <T extends FieldValues>({
  useFormMethods,
}: MNVerifyConsentProps<T>) => {
  
  const chkTermsField: MNFormCheckboxProps = {
    label: "",
    name: "chkTerms",
    className: "verify-consent-chkbox ion-no-padding ion-no-margin",
  };

  return (
    <div className="verify-consent-ctnr">
      <div className="verify-consent-chk-ctnr">
        <FormProvider {...useFormMethods}>
          <div className="verify-chk-lbl-ctnr">
            <MNFormCheckbox {...chkTermsField} />
            <IonLabel className="verify-consent-text">
              By providing your personal information, you consent to its
              collection, use, processing, and storage in accordance with
              the provisions of the <b>Data Privacy Act of 2012</b> and the
              platform’s{" "}
              <a
                className="text-terms-policy"
                href={`${MAIN_WEB_URL}terms-and-conditions`}
                target="_blank"
              >
                <b>Terms & Condition</b>
              </a>{" "}
              and{" "}
              <a
                className="text-terms-policy"
                href={`${MAIN_WEB_URL}privacy-policy`}
                target="_blank"
              >
                <b>Data Privacy Policy</b>
              </a>.
            </IonLabel>
          </div>
        </FormProvider>
      </div>
    </div>
  );
}

export default MNVerifyConsent;
