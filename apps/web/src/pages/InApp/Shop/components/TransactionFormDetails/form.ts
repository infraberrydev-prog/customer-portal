import { MNFormCheckboxProps } from "components/forms/MNFormCheckbox/MNFormCheckbox";
import { MNFormInputProps } from "components/forms/MNFormInput/MNFormInput";
import { MNFormTextAreaProps } from "components/forms/MNFormTextArea/MNFormTextArea";
import {
  allowOnlyNumbers,
  emailValidateChars,
  emailValidation,
  handlePasteOnlyNumbers,
} from "utils/lib/common";
import {
  DEFAULT_MAX,
  DEFAULT_MIN_MAX,
  getMaxLengthValidationMsg,
} from "utils/lib/validations";
import {
  handleInputKeyValidation,
  handleInputPasteValidation,
  InputValidators,
  validateNotEmpty,
} from "utils/lib/validations/textInput";

export interface TransactionForm {
  fullName: string;
  emailAddress: string;
  checkGift: boolean;
  billToSelf: boolean;
  messageToRecipient: string;
  billingInfoName: string;
  billingInfoEmailAddress: string;
  billingInfoAddress: string;
  billingTin?: string;
}

export const FIELD_NAME_FULL_NAME = "Full Name";
export const FIELD_NAME_EMAIL_ADDRESS = "Email Address";
export const FIELD_NAME_MESSAGE_TO_RECIPIENT = "Message";
export const FIELD_NAME_BILLING_INFO_NAME = "Name";
export const FIELD_NAME_BILLING_INFO_EMAIL_ADDRESS = "Email Address";
export const FIELD_NAME_BILLING_INFO_ADDRESS = "Address";
export const FIELD_NAME_BILLING_TIN = "Tax Identification Number";

export const getFormProps = () => {
  const namValidators = InputValidators.alphaWithCustomSymbols(".,'-");
  const max100 = {
    value: 100,
    message: getMaxLengthValidationMsg(100),
  };
  const max500 = {
    value: 500,
    message: getMaxLengthValidationMsg(500),
  };
  const defaultEmailField: MNFormInputProps = {
    label: FIELD_NAME_EMAIL_ADDRESS,
    name: "emailAddress",
    type: "text",
    placeholder: "Enter Email Address",
    showRequiredMarker: true,
    maxlength: DEFAULT_MAX,
    rules: {
      required: "This field is required.",
      ...DEFAULT_MIN_MAX,
      pattern: emailValidation(),
      validate: emailValidateChars,
    },
    onKeyDown: (e: React.KeyboardEvent) => {
      const charCode = e.key;
      if (
        charCode === "Backspace" ||
        charCode === "Delete" ||
        charCode === "ArrowLeft" ||
        charCode === "ArrowRight" ||
        charCode === "Tab"
      ) {
        return;
      }

      if (e.key === " ") {
        e.preventDefault();
      }
    },
  };

  return {
    fullNameField: {
      label: FIELD_NAME_FULL_NAME,
      name: "fullName",
      type: "text",
      placeholder: "Enter Full Name",
      showRequiredMarker: true,
      maxlength: max100.value,
      rules: {
        required: "This field is required.",
        maxLength: max100,
        validate: validateNotEmpty,
      },
      onKeyDown: (e) => handleInputKeyValidation(e, namValidators),
      onPaste: (e) => handleInputPasteValidation(e, namValidators),
    } as MNFormInputProps,

    emailAddressField: {
      ...defaultEmailField,
    },

    checkGiftField: {
      label: "Purchase as a gift",
      name: "checkGift",
      className: "share-info-consent-chkbox ion-no-padding ion-no-margin",
    } as MNFormCheckboxProps,

    billToSelfField: {
      label: "Bill to myself",
      name: "billToSelf",
      className: "share-info-consent-chkbox ion-no-padding ion-no-margin",
    } as MNFormCheckboxProps,

    messageToRecipientField: {
      label: FIELD_NAME_MESSAGE_TO_RECIPIENT,
      name: "messageToRecipient",
      type: "text",
      placeholder: "Enter Message",
      maxlength: max100.value,
      rules: {
        maxLength: max100,
      },
      className: "textarea-input-like",
    } as MNFormTextAreaProps,

    billingInfoNameField: {
      label: FIELD_NAME_BILLING_INFO_NAME,
      name: "billingInfoName",
      type: "text",
      placeholder: "Enter Name",
      showRequiredMarker: true,
      maxlength: max100.value,
      rules: {
        required: "This field is required.",
        maxLength: max100,
        validate: validateNotEmpty,
      },
      onKeyDown: (e) => handleInputKeyValidation(e, namValidators),
      onPaste: (e) => handleInputPasteValidation(e, namValidators),
    } as MNFormInputProps,

    billingInfoEmailAddress: {
      ...defaultEmailField,
      label: FIELD_NAME_BILLING_INFO_EMAIL_ADDRESS,
      name: "billingInfoEmailAddress",
    },

    billingInfoAddressField: {
      label: FIELD_NAME_BILLING_INFO_ADDRESS,
      name: "billingInfoAddress",
      type: "text",
      placeholder: "Enter Address",
      maxlength: max500.value,
      className: "textarea-min-height",
      showRequiredMarker: true,
      optionalLabel: "(Optional)",
    } as MNFormTextAreaProps,

    billingTinField: {
      label: FIELD_NAME_BILLING_TIN,
      name: "billingTin",
      type: "text",
      placeholder: "Enter TIN",
      maxlength: 12,
      rules: {
        maxLength: { value: 12, message: "Maximum length is 12 digits." },
        pattern: {
          value: /^[0-9]+$/,
          message: "TIN must contain numbers only.",
        },
      },
      onKeyDown: allowOnlyNumbers,
      onPaste: handlePasteOnlyNumbers,
      showOptionalMarker: true,
    } as MNFormInputProps,
  };
};
