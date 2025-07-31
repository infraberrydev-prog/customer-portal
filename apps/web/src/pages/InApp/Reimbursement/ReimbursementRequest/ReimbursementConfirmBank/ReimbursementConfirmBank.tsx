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
import { debounce, isEmpty, isEqual } from "lodash";
import { MNButton } from "components/MNButton/MNButton";
import {
  MNFormInputProps,
  MNFormInput,
} from "components/forms/MNFormInput/MNFormInput";
import {
  MNFormCheckboxProps,
  MNFormCheckbox,
} from "components/forms/MNFormCheckbox/MNFormCheckbox";
import { MNFormSearchAutoCompleteProps } from "components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import MNFormSearchAutoComplete from "components/forms/MNFormSearchAutoComplete/MNFormSearchAutoComplete";
import {
  StepComponentProps,
  ReimbursementBankInfo,
  useReimbursementRequestInfoStore,
} from "../useReimbursmentRequestInfoStore";
import BankInfo from "../ReimbursementRequestSummary/BankInfo/BankInfo";
import {
  allowOnlyCustomAlpha,
  allowOnlyNumbers,
  handlePasteCustomAlpha,
  handlePasteOnlyNumbers,
} from "utils/lib/common";
import {
  getBanks,
  saveBankDetails,
} from "services/loa-reimbursement/reimbursementRequest";
import { iFormSearchDropdownProps } from "types/Global/global";
import { useAuthStore } from "stores/global/auth";
import { useMNDialogStore } from "components/MNDialog/store";
import CancelBankEditDialog from "./CancelBankEditDialog/CancelBankEditDialog";
import { AxiosError } from "axios";
import WarningLogOut, { sessionTimeOut } from "routes/WarningLogOut";

const ReimbursementConfirmBank = ({
  updateSwiperHeight,
}: StepComponentProps) => {
  const {
    reimbursementBankDetails,
    setReimbursementBankDetails,
    loadingBanks,
    isEditingBanks,
    setIsEditingBanks,
    reimbursementCurrentStep,
    setReimbursementCurrentStep,
  } = useReimbursementRequestInfoStore();
  const { showDialog } = useMNDialogStore();
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";
  const { authUser } = useAuthStore();

  const useFormMethods = useForm<ReimbursementBankInfo>({
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const resetBankForm = () => {
    useFormMethods.reset({
      bankName: {
        value: reimbursementBankDetails?.bankName,
        label: reimbursementBankDetails?.bankName,
      },
      accountNumber: reimbursementBankDetails?.accountNumber,
      accountHolder: reimbursementBankDetails?.accountHolder,
    });
  };

  const handleEditReimbursementBankInfo = () => {
    resetBankForm();
    setIsEditingBanks(true);
  };

  const handleCancelEdit = () => {
    resetBankForm();
    setIsEditingBanks(false);
  };

  const debouncedSearch = useMemo(() => {
    return debounce(
      async (
        query: string,
        callback: (results: iFormSearchDropdownProps[]) => void
      ) => {
        try {
          const banks = await getBanks(query);
          const options = banks.map((item) => ({
            value: item.id,
            key: item.id.toString(),
            label: item.bank_name,
          }));
          callback(options);
        } catch (error) {
          // console.error("Error fetching banks:", error);
          const respError = (error as unknown as AxiosError).response?.data as {
            message: string;
            statusCode: number;
          };
          if (respError.statusCode === 440) {
            showDialog({ 
              dialogComponent: 
                <WarningLogOut
                  title={sessionTimeOut.title}
                  label={sessionTimeOut.label}
                />, 
              hideCloseBtn: true 
            });
          }
          callback([]);
        }
      },
      300
    );
  }, []);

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
    name: "accountHolder",
    type: "text",
    placeholder: "Enter Account Name",
    showRequiredMarker: true,
    maxlength: DEFAULT_MAX,
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      ...DEFAULT_NAME_PATTERN("Account Name"),
    },
    onKeyDown: allowOnlyCustomAlpha,
    onPaste: handlePasteCustomAlpha,
    updateSwiperHeight: () => updateSwiperHeight?.(),
  };

  const accountNumberField: MNFormInputProps = {
    label: "Account Number (10-18 digits)",
    name: "accountNumber",
    type: "text",
    placeholder: "000000000000000000",
    showRequiredMarker: true,
    maxlength: 18,
    rules: {
      required: "This field is required",
      ...DEFAULT_BANK_ID_MIN_MAX,
    },
    onKeyDown: allowOnlyNumbers,
    onPaste: handlePasteOnlyNumbers,
    updateSwiperHeight: () => updateSwiperHeight?.(),
  };

  const bankNameField: MNFormSearchAutoCompleteProps = useMemo(() => {
    return {
      label: "Bank Name",
      name: "bankName",
      placeholder: "Search Bank Name",
      showRequiredMarker: true,
      hideArrows: true,
      queryLoading: loadingBanks,
      restrictToAlphaOnly: true,
      rules: {
        required: "Select Bank Name",
      },
      selectOptions: [], // still empty by default
      onSearch: (query: string) =>
        new Promise((resolve) => {
          debouncedSearch(query, resolve);
        }),
    };
  }, [loadingBanks, debouncedSearch]);

  const handleNext = useFormMethods.handleSubmit(async (bankDetails) => {
    try {
      if (
        !isEmpty(bankDetails) ||
        !isEqual(bankDetails, reimbursementBankDetails)
      ) {
        const saveRequest = {
          memberId: authUser?.profile.id || "",
          accountHolder: bankDetails.accountHolder,
          bankName: bankDetails.bankName, // Pass the full object
          accountNumber: bankDetails.accountNumber,
        };
        const saveRequestStore = {
          accountHolder: bankDetails.accountHolder,
          bankName: bankDetails.bankName.label, // Pass the full object
          accountNumber: bankDetails.accountNumber,
        };

        await saveBankDetails({
          memberId: saveRequest.memberId,
          accountHolder: saveRequest.accountHolder,
          bankName: saveRequest.bankName.label, // API expects string
          accountNumber: saveRequest.accountNumber,
        });
        setReimbursementBankDetails(saveRequestStore);
      }
    } catch (error) {
      // console.error("Error saving bank details:", error);
      const respError = (error as unknown as AxiosError).response?.data as {
        message: string;
        statusCode: number;
      };
      if (respError && (respError.statusCode) === 440) {
        showDialog({ 
          dialogComponent: 
            <WarningLogOut
              title={sessionTimeOut.title}
              label={sessionTimeOut.label}
            />, 
          hideCloseBtn: true 
        });
      }
    }

    if (!isEditingBanks) {
      setReimbursementCurrentStep(reimbursementCurrentStep + 1);
    }
    setIsEditingBanks(false);
  });

  const renderField = () => {
    return (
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
              I acknowledge and consent to the secure processing of my bank
              account information in compliance with the{" "}
              <a
                className="text-terms-policy"
                href={`https://privacy.gov.ph/data-privacy-act/`}
                target="_blank"
              >
                Philippines' Data Privacy Act (DPA)
              </a>
              .
            </div>
          </div>
        </div>
      </FormProvider>
    );
  };

  // useEffect(() => {
  //   console.log("bankDetailsInfo--", reimbursementBankDetails);
  // }, [reimbursementBankDetails]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      updateSwiperHeight?.();
    }, 100);
    return () => clearTimeout(timeout);
  }, [isEditingBanks]);

  return (
    <div
      className={`confirm-reimbursement-bank-container mn-flex column gap-24 ${breakpoint}`}
    >
      <div className="confirm-bank-form-title-desc dark">
        <IonLabel className="confirm-bank-form-title mn-font-lg bold">
          {" "}
          {!isEditingBanks
            ? `Confirm Bank Information ${" "}`
            : "Edit Bank Information"}
        </IonLabel>
        <IonLabel className="mn-text description">
          {" "}
          Please ensure all bank information is accurate, as it will be used to
          process reimbursements.{" "}
        </IonLabel>
      </div>

      {!isEmpty(reimbursementBankDetails) && !isEditingBanks ? (
        <>
          <BankInfo />
          <div className="confim-bank-edit">
            <a
              onClick={() => {
                handleEditReimbursementBankInfo();
              }}
            >
              Edit my bank information{" "}
            </a>
          </div>
        </>
      ) : (
        <> {renderField()} </>
      )}

      <div className={`mn-flex ${isMobile ? "column" : "row-reverse"} gap-4`}>
        <MNButton
          size="medium"
          color="primary"
          className={!isMobile ? "desktop-continue-button" : ""}
          disabled={
            isEditingBanks || isEmpty(reimbursementBankDetails)
              ? !isFormReady
              : false
          }
          onClick={() => handleNext()}
        >
          {" "}
          <IonLabel className="next-text">
            {" "}
            {isEditingBanks ||
            (!isEditingBanks && isEmpty(reimbursementBankDetails))
              ? "Save"
              : "Next"}{" "}
          </IonLabel>
        </MNButton>
        <MNButton
          className={!isMobile ? "desktop-continue-button neutral" : "neutral"}
          fill="outline"
          size="medium"
          onClick={() => {
            if (isEditingBanks) {
              showDialog({
                dialogComponent: (
                  <CancelBankEditDialog onConfirm={handleCancelEdit} />
                ),
                hideCloseBtn: true,
              });
            }
            if (!isEditingBanks) {
              setReimbursementCurrentStep(reimbursementCurrentStep - 1);
            }
          }}
        >
          {" "}
          <IonLabel className="previous-text">
            {" "}
            {isEditingBanks ? "Cancel" : "Previous"}{" "}
          </IonLabel>
        </MNButton>
      </div>
    </div>
  );
};

export default ReimbursementConfirmBank;
