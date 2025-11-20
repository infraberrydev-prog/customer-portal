import { useEffect, useMemo, useRef } from "react";

import { IonLabel } from "@ionic/react";
import { shallow } from "zustand/shallow";

import { MNFormCheckbox } from "components/forms/MNFormCheckbox/MNFormCheckbox";
import { MNFormInput } from "components/forms/MNFormInput/MNFormInput";
import { MNFormTextArea } from "components/forms/MNFormTextArea/MNFormTextArea";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";

import { getFormProps, TransactionForm } from "../../form";
import { useTransactionFormStore } from "../../transactionFormStore";
import CardFormDetails from "../CardFormDetails";

import "./RecipientFormDetails.scss";
import { useFormContext, UseFormResetField, useWatch } from "react-hook-form";
import { useAuthStore } from "stores/global/auth";
import { formatToTitleCase } from "utils/lib/common";

interface RecipientFormDetailsProps {
  isGift: boolean;
  resetField: UseFormResetField<TransactionForm>;
}

const RecipientFormDetails = ({
  isGift,
  resetField,
}: RecipientFormDetailsProps) => {
  const { authUser } = useAuthStore();

  const formContext = useFormContext();
  if (!formContext) return null;
  const { control } = formContext;

  const [order, mode, setFormFields, formFields] = useTransactionFormStore(
    (store) => [store.order, store.mode, store.setFormFields, store.formFields],
    shallow
  );

  const isEditMode = mode === "edit";
  const isSummary = mode === "summary";
  const isViewMode = mode === "view";
  const formProps = useMemo(() => {
    return getFormProps();
  }, []);

  const checkGift = useWatch({ control, name: "checkGift" });
  const billToSelf = useWatch({ control, name: "billToSelf" });
  const prevBillToSelfRef = useRef<boolean>(false);

  useEffect(() => {
    const prev = prevBillToSelfRef.current;
    const currentFields = useTransactionFormStore.getState().formFields;

    if (billToSelf && !prev) {
      // Checkbox was just checked → pre-fill
      const name = `${formatToTitleCase(
        authUser?.profile?.personal?.firstName || ""
      )} ${formatToTitleCase(authUser?.profile?.personal?.lastName || "")}`;
      const currentAddress = authUser?.address?.currentAddress;
      const currentEmail = authUser?.profile?.personal?.email || "";
      const fullAddress = [
        currentAddress?.streetAddress,
        currentAddress?.barangay?.description,
        currentAddress?.cityMunicipality?.description,
        currentAddress?.province?.description,
        currentAddress?.zipCode,
      ]
        .filter(Boolean)
        .join(" ");

      setFormFields({
        ...currentFields,
        billingInfoName: name,
        billingInfoEmailAddress: currentEmail,
        billingInfoAddress: fullAddress,
      });

      resetField("billingInfoName", { defaultValue: name });
      resetField("billingInfoEmailAddress", { defaultValue: currentEmail });
      resetField("billingInfoAddress", { defaultValue: fullAddress });
    }

    if (!billToSelf && prev) {
      // Checkbox was just unchecked → erase
      setFormFields({
        ...currentFields,
        billingInfoName: "",
        billingInfoEmailAddress: "",
        billingInfoAddress: "",
      });

      resetField("billingInfoName", { defaultValue: "" });
      resetField("billingInfoEmailAddress", { defaultValue: "" });
      resetField("billingInfoAddress", { defaultValue: "" });
    }

    if (!checkGift && billToSelf) {
      // Uncheck "Bill to Self" if product is no longer a gift
      setFormFields({ ...currentFields, billToSelf: false });
      resetField("billToSelf", { defaultValue: false });
    }

    prevBillToSelfRef.current = billToSelf;
  }, [billToSelf, checkGift, authUser, resetField, setFormFields]);

  return (
    <CardFormDetails className="gap-16 recipient-form-details">
      <IonLabel className="mn-text no-weight-16 bold">
        Recipient Details
      </IonLabel>

      {isEditMode ? (
        <MNFormInput {...formProps.fullNameField} />
      ) : (
        <MNKeyValuePair
          keyText="Full Name"
          className="recipient-data"
          value={isViewMode ? order.recipientName : formFields.fullName}
        />
      )}

      {isEditMode ? (
        <MNFormInput {...formProps.emailAddressField} />
      ) : (
        <MNKeyValuePair
          keyText="Email Address"
          className="recipient-data"
          value={isViewMode ? order.recipientEmail : formFields.emailAddress}
        />
      )}

      {(isEditMode || (!isEditMode && checkGift)) && (
        <MNFormCheckbox {...formProps.checkGiftField} disabled={!isEditMode} />
      )}

      {isEditMode ? (
        isGift && <MNFormTextArea {...formProps.messageToRecipientField} />
      ) : isGift && isSummary ? (
        <MNKeyValuePair
          keyText="Message"
          className="recipient-data"
          value={formFields.messageToRecipient}
        />
      ) : (
        isViewMode &&
        order.billingAddress && (
          <MNKeyValuePair
            keyText="Message"
            className="recipient-data"
            value={order.messageToRecipient}
          />
        )
      )}

      <IonLabel className="mn-text no-weight-16 bold">
        Billing Information
      </IonLabel>

      <div className="mn-flex column gap-8">
        {isEditMode && isGift && (
          <MNFormCheckbox {...formProps.billToSelfField} />
        )}
        {isEditMode ? (
          <MNFormInput
            {...formProps.billingInfoNameField}
            disabled={billToSelf}
          />
        ) : (
          <MNKeyValuePair
            keyText="Name"
            className="recipient-data"
            value={isViewMode ? order.billingName : formFields.billingInfoName}
          />
        )}
        {isEditMode ? (
          <MNFormInput
            {...formProps.billingInfoEmailAddress}
            disabled={billToSelf}
          />
        ) : (
          <MNKeyValuePair
            keyText="Email Address"
            className="recipient-data"
            value={
              isViewMode
                ? order.billingEmail
                : formFields.billingInfoEmailAddress
            }
          />
        )}
        {isEditMode ? (
          <MNFormTextArea
            {...formProps.billingInfoAddressField}
            disabled={billToSelf}
          />
        ) : (
          <MNKeyValuePair
            keyText="Address"
            className="recipient-data"
            value={
              isViewMode ? order.billingAddress : formFields.billingInfoAddress
            }
          />
        )}
      </div>
    </CardFormDetails>
  );
};

export default RecipientFormDetails;
