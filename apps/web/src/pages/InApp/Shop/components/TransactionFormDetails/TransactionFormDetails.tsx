import { useEffect } from "react";

import { IonSpinner } from "@ionic/react";
import { useQuery } from "@tanstack/react-query";
import { isEmpty } from "lodash";
import { shallow } from "zustand/shallow";

import { getOrderData, QUERY_KEY } from "services/shop/order";
import { useBreakpoint } from "utils/global";

import ActionBar from "./ActionBar/ActionBar";
import ProductFormDetails from "./CardFormDetails/ProductFormDetails/ProductFormDetails";
import RecipientFormDetails from "./CardFormDetails/RecipientFormDetails/RecipientFormDetails";
import PendingBanner from "./PendingBanner/PendingBanner";
import { useTransactionFormStore } from "./transactionFormStore";

import "./TransactionFormDetails.scss";

interface TransactionFormDetailsProps {
  refNo: number;
  // mode: Mode; // TODO: To handle form later in Process Referrals module
}

/**
 * This component displays order form or details.
 * It is named "Transaction" to align with the screen header, which is labeled "Transaction Details".
 */
const TransactionFormDetails = ({
  refNo,
}: // mode, // TODO: To handle form later in Process Referrals module
TransactionFormDetailsProps) => {
  const breakpoint = useBreakpoint();
  const [setOrder, order, cleanUpStore] = useTransactionFormStore(
    (store) => [store.setOrder, store.order, store.cleanUpStore],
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

  useEffect(() => {
    if (fetchedOrder) {
      setOrder(fetchedOrder);
    }

    return () => cleanUpStore();
  }, [fetchedOrder]);

  // JSX
  return (
    <div className="transaction-form-details-container">
      {isDataLoaded && !isEmpty(order) ? (
        <div
          className={`transaction-form-details-container__contents ${breakpoint}`}
        >
          {order.status === "Pending" && <PendingBanner />}
          <ProductFormDetails />
          <RecipientFormDetails />
          {!isFinishedOrder && <ActionBar />}
        </div>
      ) : // Loading UI
      !isDataLoaded ? (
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
