import { useMemo } from "react";

import { IonLabel } from "@ionic/react";
import { shallow } from "zustand/shallow";

import { MNFormCheckbox } from "components/forms/MNFormCheckbox/MNFormCheckbox";
import { MNFormInput } from "components/forms/MNFormInput/MNFormInput";
import { MNFormTextArea } from "components/forms/MNFormTextArea/MNFormTextArea";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";

import { getFormProps } from "../../form";
import { useTransactionFormStore } from "../../transactionFormStore";
import CardFormDetails from "../CardFormDetails";

import "./RecipientFormDetails.scss";

interface RecipientFormDetailsProps {
  isGift: boolean;
}

const RecipientFormDetails = ({ isGift }: RecipientFormDetailsProps) => {
  const [order, mode] = useTransactionFormStore(
    (store) => [store.order, store.mode],
    shallow
  );

  const isEditMode = mode === "edit";
  const formProps = useMemo(() => {
    return getFormProps();
  }, []);

  return (
    <CardFormDetails className="gap-16 recipient-form-details">
      <IonLabel className="mn-text no-weight-16 bold">
        Recipient Details
      </IonLabel>

      {isEditMode ? (
        <MNFormInput {...formProps.recipientFullNameField} />
      ) : (
        <MNKeyValuePair
          keyText="Recipient Full Name"
          className="no-ellipsis"
          value={order.recipientName}
        />
      )}

      {isEditMode ? (
        <MNFormInput {...formProps.recipientEmailAddressField} />
      ) : (
        <MNKeyValuePair
          keyText="Recipient Email Address"
          className="no-ellipsis"
          value={order.recipientEmail}
        />
      )}

      {isEditMode && <MNFormCheckbox {...formProps.checkGiftField} />}

      {isEditMode
        ? isGift && <MNFormTextArea {...formProps.messageToRecipientField} />
        : order.messageToRecipient && (
            <MNKeyValuePair
              keyText="Message to recipient"
              className="no-ellipsis"
              value={order.messageToRecipient}
            />
          )}

      <IonLabel className="mn-text no-weight-16 bold">
        Billing Information
      </IonLabel>

      <div className="mn-flex column gap-8">
        {isEditMode ? (
          <MNFormInput {...formProps.billingInfoNameField} />
        ) : (
          <MNKeyValuePair
            keyText="Name"
            className="no-ellipsis"
            value={order.billingInfoName}
          />
        )}
        {isEditMode ? (
          <MNFormTextArea {...formProps.billingInfoAddressField} />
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
