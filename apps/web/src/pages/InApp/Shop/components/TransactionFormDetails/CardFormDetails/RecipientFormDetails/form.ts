import { MNFormCheckboxProps } from "components/forms/MNFormCheckbox/MNFormCheckbox";
import { MNFormInputProps } from "components/forms/MNFormInput/MNFormInput";
import { MNFormTextAreaProps } from "components/forms/MNFormTextArea/MNFormTextArea";
import { emailValidateChars, emailValidation } from "utils/lib/common";
import {
  DEFAULT_MAX,
  DEFAULT_MIN_MAX,
  getMaxLengthValidationMsg,
} from "utils/lib/validations";
import {
  handleInputKeyValidation,
  handleInputPasteValidation,
  InputValidators,
} from "utils/lib/validations/textInput";

export interface RecipientDetailsForm {
  recipientFullName: string;
  recipientEmailAddress: string;
  checkGift: boolean;
  messageToRecipient: string;
  billingInfoName: string;
  billingInfoAddress: string;
}

export const FIELD_NAME_RECIPIENT_FULL_NAME = "Recipient Full Name";
export const FIELD_NAME_RECIPIENT_EMAIL_ADDRESS = "Recipient Email Address";
export const FIELD_NAME_MESSAGE_TO_RECIPIENT = "Message to recipient";
export const FIELD_NAME_BILLING_INFO_NAME = "Name";
export const FIELD_NAME_BILLING_INFO_ADDRESS = "Address";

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

  return {
    recipientFullNameField: {
      label: FIELD_NAME_RECIPIENT_FULL_NAME,
      name: "recipientFullName",
      type: "text",
      placeholder: "Enter Full Name",
      showRequiredMarker: true,
      maxlength: max100.value,
      rules: {
        required: "This field is required.",
        maxLength: max100,
      },
      onKeyDown: (e) => handleInputKeyValidation(e, namValidators),
      onPaste: (e) => handleInputPasteValidation(e, namValidators),
    } as MNFormInputProps,

    recipientEmailAddressField: {
      label: FIELD_NAME_RECIPIENT_EMAIL_ADDRESS,
      name: "recipientEmailAddress",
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
    } as MNFormInputProps,

    checkGiftField: {
      label: "Purchase as a gift",
      name: "checkGift",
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
      },
      onKeyDown: (e) => handleInputKeyValidation(e, namValidators),
      onPaste: (e) => handleInputPasteValidation(e, namValidators),
    } as MNFormInputProps,

    billingInfoAddressField: {
      label: FIELD_NAME_BILLING_INFO_ADDRESS,
      name: "billingInfoAddress",
      type: "text",
      placeholder: "Enter Address",
      maxlength: max500.value,
      showRequiredMarker: true,
      rules: {
        required: "This field is required.",
        maxLength: max500,
      },
      className: "textarea-min-height",
    } as MNFormTextAreaProps,
  };
};
