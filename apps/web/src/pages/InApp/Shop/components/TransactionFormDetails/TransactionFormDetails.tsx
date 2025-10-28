import { useEffect } from "react";

import { IonSpinner } from "@ionic/react";
import { useQuery } from "@tanstack/react-query";
import { isEmpty } from "lodash";
import { FormProvider, useForm } from "react-hook-form";
import { shallow } from "zustand/shallow";

import { getOrderData, QUERY_KEY } from "services/shop/order";
import { useBreakpoint } from "utils/global";

import ActionBar from "./ActionBar/ActionBar";
import ProductFormDetails from "./CardFormDetails/ProductFormDetails/ProductFormDetails";
import RecipientFormDetails from "./CardFormDetails/RecipientFormDetails/RecipientFormDetails";
import { TransactionForm } from "./form";
import PendingBanner from "./PendingBanner/PendingBanner";
import {
  TransactionMode,
  useTransactionFormStore,
} from "./transactionFormStore";

import "./TransactionFormDetails.scss";

interface TransactionFormDetailsProps {
  refNo: number;
  mode?: TransactionMode;
}

/**
 * This component displays order form or details.
 * It is named "Transaction" to align with the screen header, which is labeled "Transaction Details".
 */
const TransactionFormDetails = ({
  refNo,
  mode = "view",
}: TransactionFormDetailsProps) => {
  const breakpoint = useBreakpoint();
  const [setOrder, order, setMode, cleanUpStore] = useTransactionFormStore(
    (store) => [store.setOrder, store.order, store.setMode, store.cleanUpStore],
    shallow
  );

  const {
    isLoading,
    isRefetching,
    data: fetchedOrder,
  } = useQuery({
    queryKey: [QUERY_KEY.getOrderData, refNo],
    queryFn: () => getOrderData({ refNo }),
  });

  const isDataLoaded = !isLoading && !isRefetching;
  const isFinishedOrder =
    order.status === "Completed" || order.status === "Cancelled";
  const isEditMode = mode === "edit";

  // For Edit mode only
  const useFormMethods = useForm<TransactionForm>({
    mode: "all",
    reValidateMode: "onChange",
  });
  const { watch, handleSubmit, resetField } = useFormMethods;
  const watchCheckGiftField = watch("checkGift");
  const formValues = watch();
  const isFormValid =
    formValues.recipientFullName &&
    formValues.recipientEmailAddress &&
    formValues.recipientEmailAddress &&
    formValues.recipientFullName;

  // Side effects
  useEffect(() => {
    setMode(mode);
    if (fetchedOrder) {
      setOrder(fetchedOrder);
    }

    return () => cleanUpStore();
  }, [fetchedOrder]);

  // JSX
  const mainContent = (
    <div
      className={`transaction-form-details-container__contents ${breakpoint}`}
    >
      {!isEditMode && order.status === "Pending" && <PendingBanner />}
      <ProductFormDetails />
      <RecipientFormDetails
        isGift={watchCheckGiftField}
        resetField={resetField}
      />
      {!isFinishedOrder ? (
        <ActionBar />
      ) : (
        isEditMode && (
          <ActionBar onSubmit={handleSubmit} isFormValid={isFormValid} />
        )
      )}
    </div>
  );

  return (
    <div className="transaction-form-details-container">
      {isDataLoaded && !isEmpty(order) ? (
        isEditMode ? (
          <FormProvider {...useFormMethods}>{mainContent}</FormProvider>
        ) : (
          mainContent
        ) // Loading UI
      ) : !isDataLoaded ? (
        <div className="center-spinner">
          <IonSpinner color="primary" />
        </div>
      ) : (
        // Fallback for no order data fetched
        <p>No data</p>
      )}
    </div>
  );
};

export default TransactionFormDetails;
