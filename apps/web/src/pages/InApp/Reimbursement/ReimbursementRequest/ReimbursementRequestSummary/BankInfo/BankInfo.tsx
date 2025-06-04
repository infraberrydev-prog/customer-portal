import "./BankInfo.scss";
import { useReimbursementRequestInfoStore } from "../../useReimbursmentRequestInfoStore";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";

const BankInfo = () => {
  const { reimbursementBankDetailsInfo } = useReimbursementRequestInfoStore();
  return (
    <div className="mn-flex column gap-16 bank-info">
      <div key="member-row" className="mn-flex gap-16 column bank-info-details">
        <MNKeyValuePair
          className="row-item mn-flex gap-8"
          keyText={"Bank Name"}
          value={reimbursementBankDetailsInfo?.bankName?.label}
          useCustomStyle={true}
        />
        <MNKeyValuePair
          className="row-item mn-flex gap-8"
          keyText={"Account Number"}
          value={reimbursementBankDetailsInfo?.accountNumber}
          useCustomStyle={true}
        />
         <MNKeyValuePair
          className="row-item mn-flex gap-8"
          keyText={"Account Name"}
          value={reimbursementBankDetailsInfo?.accountName}
          useCustomStyle={true}
        />
      </div>
    </div>
  );
}

export default BankInfo;