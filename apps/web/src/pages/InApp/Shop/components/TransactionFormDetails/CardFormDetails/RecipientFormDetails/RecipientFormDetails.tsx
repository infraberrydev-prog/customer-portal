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
import { UseFormResetField, useWatch } from "react-hook-form";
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
  const [order, mode, setFormFields] = useTransactionFormStore(
    (store) => [store.order, store.mode, store.setFormFields],
    shallow
  );

  const isEditMode = mode === "edit";
  const formProps = useMemo(() => {
    return getFormProps();
  }, []);

  const checkGift = useWatch({ name: "checkGift" });
  const billToSelf = useWatch({ name: "billToSelf" });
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
      const fullAddress = `${currentAddress?.streetAddress || ""} ${
        currentAddress?.barangay?.description || ""
      } ${currentAddress?.cityMunicipality?.description || ""} ${
        currentAddress?.province?.description || ""
      } ${currentAddress?.zipCode || ""}`;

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
          className="no-ellipsis"
          value={order.recipientName}
        />
      )}

      {isEditMode ? (
        <MNFormInput {...formProps.emailAddressField} />
      ) : (
        <MNKeyValuePair
          keyText="Email Address"
          className="no-ellipsis"
          value={order.recipientEmail}
        />
      )}

      {isEditMode && <MNFormCheckbox {...formProps.checkGiftField} />}

      {isEditMode
        ? isGift && <MNFormTextArea {...formProps.messageToRecipientField} />
        : order.messageToRecipient && (
            <MNKeyValuePair
              keyText="Message"
              className="no-ellipsis"
              value={order.messageToRecipient}
            />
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
            className="no-ellipsis"
            value={order.billingInfoName}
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
            className="no-ellipsis"
            value={order.billingInfoName}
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
            className="no-ellipsis"
            value={order.billingInfoAddress}
          />
        )}
      </div>
    </CardFormDetails>
  );
};

export default RecipientFormDetails;
