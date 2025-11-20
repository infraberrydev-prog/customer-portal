import { useParams } from "react-router-dom";

import MNBackButton from "components/MNBackButton/MNBackButton";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";

import TransactionFormDetails from "pages/InApp/Shop/components/TransactionFormDetails/TransactionFormDetails";

import "./HistoryViewDetails.scss";

const HistoryViewDetails = () => {
  const { id } = useParams();

  return (
    <MNPageNavAnimation>
      <div className="history-view-details-container">
        <MNBackButton label="Back" />
        <TransactionFormDetails refNo={id ?? ""} mode={"view"} />
      </div>
    </MNPageNavAnimation>
  );
};

export default HistoryViewDetails;
