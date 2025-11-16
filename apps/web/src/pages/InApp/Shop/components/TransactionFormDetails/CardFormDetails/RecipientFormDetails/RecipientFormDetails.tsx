import { useEffect, useMemo } from "react";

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
  const [order, mode] = useTransactionFormStore(
    (store) => [store.order, store.mode],
    shallow
  );

  const isEditMode = mode === "edit";
  const formProps = useMemo(() => {
    return getFormProps();
  }, []);

  const isBillToSelf = useWatch({
    name: "billToSelf",
  });

  useEffect(() => {
    if (isBillToSelf) {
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
      resetField("billingInfoName", {
        defaultValue: name,
      });
      resetField("billingInfoEmailAddress", {
        defaultValue: currentEmail,
      });
      resetField("billingInfoAddress", {
        defaultValue: fullAddress,
      });
    } else {
      resetField("billingInfoName", {
        defaultValue: "",
      });
      resetField("billingInfoEmailAddress", {
        defaultValue: "",
      });
      resetField("billingInfoAddress", {
        defaultValue: "",
      });
    }
  }, [isGift, authUser, isBillToSelf]);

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
            disabled={isBillToSelf}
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
            disabled={isBillToSelf}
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
            disabled={isBillToSelf}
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
