import { IonLabel } from "@ionic/react";
import { shallow } from "zustand/shallow";

import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";

import { useTransactionFormStore } from "../../transactionFormStore";
import CardFormDetails from "../CardFormDetails";

import "./RecipientFormDetails.scss";
import { FormProvider, useForm } from "react-hook-form";
import { getFormProps, RecipientDetailsForm } from "./form";
import { useMemo } from "react";
import { MNFormInput } from "components/forms/MNFormInput/MNFormInput";
import { MNFormCheckbox } from "components/forms/MNFormCheckbox/MNFormCheckbox";
import { MNFormTextArea } from "components/forms/MNFormTextArea/MNFormTextArea";

const RecipientFormDetails = () => {
  const [order, mode] = useTransactionFormStore(
    (store) => [store.order, store.mode],
    shallow
  );

  const isEditMode = mode === "edit";

  // For Edit mode only
  const useFormMethods = useForm<RecipientDetailsForm>({
    mode: "all",
    reValidateMode: "onChange",
  });
  const { watch /* handleSubmit */ } = useFormMethods;
  const formProps = useMemo(() => {
    return getFormProps();
  }, []);
  const watchCheckGiftField = watch("checkGift");
  // TODO: To handle later once the QR PH and success page is integrated
  // const formValues = watch();
  // const isFormValid =
  //   formValues.recipientFullName &&
  //   formValues.recipientEmailAddress &&
  //   (formValues.checkGift ? formValues.messageToRecipient : true) &&
  //   formValues.recipientEmailAddress &&
  //   formValues.recipientFullName;

  // JSX
  const content = (
    <>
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
        ? watchCheckGiftField && (
            <MNFormTextArea {...formProps.messageToRecipientField} />
          )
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
    </>
  );

  return (
    <CardFormDetails className="gap-16 recipient-form-details">
      {isEditMode ? (
        <FormProvider {...useFormMethods}>{content}</FormProvider>
      ) : (
        content
      )}
    </CardFormDetails>
  );
};

export default RecipientFormDetails;
