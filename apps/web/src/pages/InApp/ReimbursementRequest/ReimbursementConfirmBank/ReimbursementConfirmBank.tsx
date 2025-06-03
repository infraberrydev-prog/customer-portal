import "./ReimbursementConfirmBank.scss";
import { useEffect, useMemo } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "utils/global";
import { 
  DEFAULT_MAX,
  DEFAULT_MIN_MAX,
  DEFAULT_NAME_PATTERN,
  DEFAULT_BANK_ID_MIN_MAX,
} from "utils/lib/validations";
import { MNButton } from "components/MNButton/MNButton";
import { MNFormInputProps, MNFormInput } from "components/forms/MNFormInput/MNFormInput";
import { MNFormCheckboxProps, MNFormCheckbox } from "components/forms/MNFormCheckbox/MNFormCheckbox";
import { MNFormSearchAutoCompleteProps } from "components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import MNFormSearchAutoComplete from "components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { BANK_DUMMY } from "../dummy";
import { ReimbursementBankInfo, useReimbursementRequestInfoStore } from "../useReimbursmentRequestInfoStore";

const ReimbursementConfirmBank = () => {
  const { currentStep, setCurrentStep } = useMNProgressStepperStore();
  const { reimbursementBankDetailsInfo, setReimbursementBankDetailsInfo, loadingBanks, setSearchBank } = 
    useReimbursementRequestInfoStore();
  const breakpoint = useBreakpoint();

  const useFormMethods = useForm<ReimbursementBankInfo>({
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const chkTermsField: MNFormCheckboxProps = {
    label: "",
    name: "chkTerms",
    className: "share-info-consent-chkbox ion-no-padding ion-no-margin",
  };

  const {
    watch,
    formState: { isValid },
  } = useFormMethods;

  const chkTermsValue = watch("chkTerms");
  const isFormReady = isValid && chkTermsValue;

  const accountNameField: MNFormInputProps = {
    label: "Account Name",
    name: "accountName",
    type: "text",
    placeholder: "Enter Bank Account Name",
    showRequiredMarker: true,
    maxlength: DEFAULT_MAX,
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      ...DEFAULT_NAME_PATTERN("Account Name"),
    },
  };

  const accountNumberField: MNFormInputProps = {
    label: "Account Number (10-18 digits)",
    name: "accountNumber",
    type: "text",
    placeholder: "Enter Bank Account Number",
    showRequiredMarker: true,
    maxlength: 18,
    rules: {
      required: "Please enter a number from 10-18 digits",
      ...DEFAULT_BANK_ID_MIN_MAX,
    },
  };

  const bankNameField: MNFormSearchAutoCompleteProps = useMemo(() => {
    return {
      label: "Bank Name",
      name: "bankName",
      placeholder: "Search Bank Name",
      showRequiredMarker: true,
      hideArrows: true,
      queryLoading: loadingBanks,
      selectOptions: (BANK_DUMMY || []).map((item) => {
        return {
          value: item.id,
          key: item.key,
          label: item.name,
        };
      }),
      onSearch: async (query: string) => {
        setSearchBank(query);
          // todo: recheck implementation - for enhancements
        return new Promise((resolve) => {
          const results =(BANK_DUMMY).map((item) => {
            return {
              value: item.id,
              key: item.key,
              label: item.name,
            };
          })
            .filter((item) =>
              item.label.toLowerCase().includes(query.toLowerCase())
            );
          resolve(results);
        });
      },
    };
  }, [setSearchBank, loadingBanks]);

  const handleNext = useFormMethods.handleSubmit((bankDetails) => {
    setReimbursementBankDetailsInfo(bankDetails);
    setCurrentStep(currentStep + 1);
  });

  useEffect(() => {
    console.log("bankDetailsInfo--", reimbursementBankDetailsInfo);
  }, [reimbursementBankDetailsInfo]);

  return (
    <div
      className={`confirm-reimbursement-bank-container mn-flex column gap-24 ${breakpoint}`}
    >
      <div className="confirm-bank-form-title-desc dark">
        <IonLabel className="confirm-bank-form-title mn-font-lg bold">
          {" "}
          Confirm Bank Information{" "}
        </IonLabel>
        <IonLabel className="mn-text description">
          {" "}
          Please ensure all bank information is accurate, as it will be used to process reimbursements.{" "}
        </IonLabel>
      </div>
      {/* TODO: Add functionality if bank details are available, display instead of requesting new input */}
      <FormProvider {...useFormMethods}>
        <div className="mn-flex gap-16 column confirm-bank-details">
          <MNFormSearchAutoComplete {...bankNameField} />
          <MNFormInput {...accountNumberField} />
          <MNFormInput {...accountNameField} />
       </div>

        <div className="confirm-bank-disclaimer">
          <IonLabel>
            <b>Disclaimer:</b> Mediflex is not responsible for any financial
            losses due to incorrect or incomplete information provided.
          </IonLabel>
        </div>

        <div className="confirm-bank-acknowledge">
          <div className="chk-lbl-ctnr">
            <MNFormCheckbox {...chkTermsField} />
            <div className="terms-policy">
              I acknowledge and consent to the secure processing of my bank account information in
              compliance with the{" "}
              <a
                className="text-terms-policy"
                href={`privacy.gov.ph/data-privacy-act`}
                target="_blank"
              >
                Philippines' Data Privacy Act (DPA)
              </a>.
            </div>
          </div>
        </div>
      </FormProvider>

      <div className="mn-flex column gap-12 confirm-bank-btn">
        <MNButton
          size="medium"
          color="primary"
          disabled={!isFormReady}
          onClick={() => {
            handleNext();
          }}
        >
          <IonLabel className="next-text"> Save </IonLabel>
        </MNButton>
        <MNButton
          className="neutral"
          fill="outline"
          size="medium"
          onClick={() => {
            setCurrentStep(currentStep - 1);
          }}
        >
          <IonLabel className="previous-text"> Cancel </IonLabel>
        </MNButton>
      </div>
    </div>
  );
};

export default ReimbursementConfirmBank;
