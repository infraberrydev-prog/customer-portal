import { IonLabel } from "@ionic/react";
import { shallow } from "zustand/shallow";

import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";

import { useTransactionFormStore } from "../../transactionFormStore";
import CardFormDetails from "../CardFormDetails";

import "./RecipientFormDetails.scss";

const RecipientFormDetails = () => {
  const [order] = useTransactionFormStore((store) => [store.order], shallow);

  return (
    <CardFormDetails className="gap-16 recipient-form-details">
      <IonLabel className="mn-text no-weight-16 bold">
        Recipient Details
      </IonLabel>

      <MNKeyValuePair
        keyText="Recipient Full Name"
        className="no-ellipsis"
        value={order.recipientName}
      />

      <MNKeyValuePair
        keyText="Recipient Email Address"
        className="no-ellipsis"
        value={order.recipientEmail}
      />

      {order.messageToRecipient && (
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
        <MNKeyValuePair
          keyText="Name"
          className="no-ellipsis"
          value={order.billingInfoName}
        />

        <MNKeyValuePair
          keyText="Address"
          className="no-ellipsis"
          value={order.billingInfoAddress}
        />
      </div>
    </CardFormDetails>
  );
};

export default RecipientFormDetails;
