import MNBackButton from "components/MNBackButton/MNBackButton";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useParams } from "react-router-dom";
import TransactionFormDetails from "../components/TransactionFormDetails/TransactionFormDetails";

import "./TransactionDetails.scss";
import { shallow } from "zustand/shallow";
import { useTransactionFormStore } from "../components/TransactionFormDetails/transactionFormStore";
import { usePageStore } from "stores/global/page";
import { useScrollToTop } from "utils/hooks/useScrollToTop";

/**
 * This page component displays order form.
 * It is named "TransactionDetails" to align with the screen header, which is labeled "Transaction Details".
 */
const TransactionDetails = () => {
  const { id } = useParams();
  const { pageRef } = usePageStore();
  const [setMode, mode] = useTransactionFormStore(
    (store) => [store.setMode, store.mode],
    shallow
  );  

  useScrollToTop(pageRef, mode, false);

  return (
    <MNPageNavAnimation>
      <div className="transaction-details-container">
        <MNBackButton
          label="Back"
          onClick={mode === "summary" ? () => setMode("edit") : undefined}
        />
        <TransactionFormDetails id={id ?? ""} mode="edit" />
      </div>
    </MNPageNavAnimation>
  );
};

export default TransactionDetails;
