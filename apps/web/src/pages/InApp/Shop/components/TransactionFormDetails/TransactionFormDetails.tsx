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
import { useAuthStore } from "stores/global/auth";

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
  const { authUser } = useAuthStore();

  const breakpoint = useBreakpoint();
  const [setOrderCatalog, orderCatalog, setMode, formFields, setFormFields] =
    useTransactionFormStore(
      (store) => [
        store.setOrderCatalog,
        store.orderCatalog,
        store.setMode,
        store.formFields,
        store.setFormFields,
      ],
      shallow
    );

  const {
    isLoading,
    isRefetching,
    data: fetchedOrder,
  } = useQuery({
    queryKey: [QUERY_KEY.getOrderData, refNo],
    queryFn: () =>
      getOrderData({
        member_external_id: authUser?.profile?.id || "",
        catalog_id: refNo,
        active_only: true,
      }),
  });

  const isDataLoaded = !isLoading && !isRefetching;
  // const isFinishedOrder =
  //   order.status === "Completed" || order.status === "Cancelled";
  const isEditMode = mode === "edit";

  // For Edit mode only
  const useFormMethods = useForm<TransactionForm>({
    mode: "all",
    reValidateMode: "onChange",
    defaultValues: formFields,
  });

  const { watch, handleSubmit, resetField, formState } = useFormMethods;
  const { isValid } = formState;
  const watchCheckGiftField = watch("checkGift");

  useEffect(() => {
    const subscription = watch((values) => {
      setFormFields(values);
    });
    return () => subscription.unsubscribe();
  }, [watch, setFormFields]);

  // Side effects
  useEffect(() => {
    setMode(mode);
    if (fetchedOrder) {
      setOrderCatalog(fetchedOrder);
    }
  }, [fetchedOrder]);

  // JSX
  const mainContent = (
    <div
      className={`transaction-form-details-container__contents ${breakpoint}`}
    >
      {!isEditMode && /*order.status === "Pending" &&*/ <PendingBanner />}
      <ProductFormDetails />
      <RecipientFormDetails
        isGift={watchCheckGiftField}
        resetField={resetField}
      />
      {
        // !isFinishedOrder ? (
        //   <ActionBar />
        // ) : (
        isEditMode && (
          <ActionBar
            refNo={refNo}
            onSubmit={handleSubmit}
            isFormValid={isValid}
          />
        )
        // )
      }
    </div>
  );

  return (
    <div className="transaction-form-details-container">
      {isDataLoaded && !isEmpty(orderCatalog) ? (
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
