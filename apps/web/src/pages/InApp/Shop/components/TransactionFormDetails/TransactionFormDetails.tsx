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
import {
  HistoryDetailResponse,
  ReferralTransactionResponse,
} from "types/Shop/history";
import { getHistoryDetail, getTransactionDetail } from "services/shop/history";
import ROUTES_URL from "routes/constants/routes";

interface TransactionFormDetailsProps {
  id: string;
  mode?: TransactionMode;
}

/**
 * This component displays order form or details.
 * It is named "Transaction" to align with the screen header, which is labeled "Transaction Details".
 */
const TransactionFormDetails = ({
  id,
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
    setPaymentDetails,
  ] = useTransactionFormStore(
    (store) => [
      store.setOrder,
      store.order,
      store.setOrderCatalog,
      store.orderCatalog,
      store.setMode,
      store.formFields,
      store.setFormFields,
      store.setPaymentDetails,
    ],
    shallow
  );

  const {
    isFetching: isOrderLoading,
    isRefetching: isOrderRefetching,
    data: fetchedOrder,
  } = useQuery({
    queryKey: [QUERY_KEY.getOrderData, id],
    queryFn: () =>
      getOrderData({
        member_external_id: authUser?.profile?.id || "",
        catalog_id: Number(id),
        active_only: true,
      }),
    enabled: !!Number(id),
    refetchOnWindowFocus: false,
  });

  const isOrderLoaded = !isOrderLoading && !isOrderRefetching;
  const runHistoryDetailsApi = !!id && isOrderLoaded && !fetchedOrder;

  const {
    isFetching: isHistoryDetailLoading,
    isRefetching: isHistoryDetailRefetching,
    data: fetchedHistoryDetail,
  } = useQuery<HistoryDetailResponse>({
    queryKey: ["historyDetail", id],
    queryFn: () =>
      getHistoryDetail({
        params: { referenceNumber: id },
      }),
    enabled: runHistoryDetailsApi,
  });

  const { data: fetchedPaymentDetail } = useQuery<ReferralTransactionResponse>({
    queryKey: ["GET_TRANSACTION_DETAIL", id],
    queryFn: () =>
      getTransactionDetail({
        params: { referenceNumber: id },
      }),
    retry: 0,
    refetchOnWindowFocus: false,
    enabled: runHistoryDetailsApi,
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

  const { watch, handleSubmit, resetField, formState, getValues } =
    useFormMethods;
  const { isValid } = formState;
  const watchCheckGiftField = watch("checkGift");

  useEffect(() => {
    return () => {
      if (location.pathname !== ROUTES_URL.shop.checkout) {
        setFormFields(getValues());
      }
    };
  }, [getValues]);

  // Side effects
  useEffect(() => {
    setMode(mode);
    if (fetchedOrder) {
      setOrderCatalog(fetchedOrder);
    }
    if (fetchedHistoryDetail) {
      setOrder(fetchedHistoryDetail.data);
    }
    if (fetchedPaymentDetail) {
      setPaymentDetails(fetchedPaymentDetail);
    }
  }, [fetchedOrder, fetchedHistoryDetail, fetchedPaymentDetail]);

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
          id={Number(id)}
          onSubmit={handleSubmit}
          isFormValid={isValid}
          getValues={getValues}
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
