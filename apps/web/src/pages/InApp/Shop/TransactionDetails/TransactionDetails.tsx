import MNBackButton from "components/MNBackButton/MNBackButton";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useParams } from "react-router-dom";
import TransactionFormDetails from "../components/TransactionFormDetails/TransactionFormDetails";

import "./TransactionDetails.scss";

/**
 * This page component displays order form.
 * It is named "TransactionDetails" to align with the screen header, which is labeled "Transaction Details".
 */
const TransactionDetails = () => {
  const { id } = useParams();

  return (
    <MNPageNavAnimation>
      <div className="transaction-details-container">
        <MNBackButton label="Back" />
        <TransactionFormDetails refNo={Number(id)} mode="edit" />
      </div>
    </MNPageNavAnimation>
  );
};

export default TransactionDetails;
