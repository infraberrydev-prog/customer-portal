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
// import PendingBanner from "./PendingBanner/PendingBanner";
import {
  TransactionMode,
  useTransactionFormStore,
} from "./transactionFormStore";

import "./TransactionFormDetails.scss";
import { useAuthStore } from "stores/global/auth";
import { HistoryDetailResponse } from "types/Shop/history";
import { getHistoryDetail } from "services/shop/history";

interface TransactionFormDetailsProps {
  refNo: string;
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
  const [
    setOrder,
    order,
    setOrderCatalog,
    orderCatalog,
    setMode,
    formFields,
    setFormFields,
  ] = useTransactionFormStore(
    (store) => [
      store.setOrder,
      store.order,
      store.setOrderCatalog,
      store.orderCatalog,
      store.setMode,
      store.formFields,
      store.setFormFields,
    ],
    shallow
  );

  const {
    isFetching: isOrderLoading,
    isRefetching: isOrderRefetching,
    data: fetchedOrder,
  } = useQuery({
    queryKey: [QUERY_KEY.getOrderData, refNo],
    queryFn: () =>
      getOrderData({
        member_external_id: authUser?.profile?.id || "",
        catalog_id: Number(refNo),
        active_only: true,
      }),
    enabled: !!Number(refNo),
  });

  const isOrderLoaded = !isOrderLoading && !isOrderRefetching;

  const {
    isFetching: isHistoryDetailLoading,
    isRefetching: isHistoryDetailRefetching,
    data: fetchedDetail,
  } = useQuery<HistoryDetailResponse>({
    queryKey: ["historyDetail", refNo],
    queryFn: () =>
      getHistoryDetail({
        params: { referenceNumber: refNo },
      }),
    enabled: !!refNo && isOrderLoaded && !fetchedOrder,
  });

  const isHistoryDetailLoaded =
    !isHistoryDetailLoading && !isHistoryDetailRefetching;

  const isEditMode = mode === "edit";
  const isSummary = mode === "summary";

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
    if (fetchedDetail) {
      setOrder(fetchedDetail.data);
    }
  }, [fetchedOrder, fetchedDetail]);

  // JSX
  const mainContent = (
    <div
      className={`transaction-form-details-container__contents ${breakpoint}`}
    >
      {/* {!isEditMode && order.status === "Pending" && <PendingBanner />} */}
      <ProductFormDetails />
      <RecipientFormDetails
        isGift={watchCheckGiftField}
        resetField={resetField}
      />
      {!isEditMode && !isSummary ? (
        <ActionBar />
      ) : (
        <ActionBar
          refNo={Number(refNo)}
          onSubmit={handleSubmit}
          isFormValid={isValid}
        />
      )}
    </div>
  );

  return (
    <div className="transaction-form-details-container">
      {(isOrderLoaded && !isEmpty(orderCatalog)) ||
      (isHistoryDetailLoaded && !isEmpty(order)) ? (
        <FormProvider {...useFormMethods}>{mainContent}</FormProvider>
      ) : isOrderLoading || isHistoryDetailLoading ? (
        <div className="center-spinner">
          <IonSpinner color="primary" />
        </div>
      ) : (
        <p>No data</p>
      )}
    </div>
  );
};

export default TransactionFormDetails;
