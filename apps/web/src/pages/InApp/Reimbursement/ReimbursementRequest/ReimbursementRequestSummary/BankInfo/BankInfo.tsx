import "./BankInfo.scss";
import { useReimbursementRequestInfoStore } from "../../useReimbursmentRequestInfoStore";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
// import { useBreakpoint } from "utils/global";
// import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";

const BankInfo = () => {
  // const breakpoint = useBreakpoint();
  // const isMobile = breakpoint !== "laptop";
  const { reimbursementBankDetails } = useReimbursementRequestInfoStore();
  // const { isOona } = useSubdomainStore();
  const bankFields = [
    {
      keyText: "Bank Name",
      value: reimbursementBankDetails?.bankName,
    },
    {
      keyText: "Account Number",
      value: reimbursementBankDetails?.accountNumber,
    },
    {
      keyText: "Account Name",
      value: reimbursementBankDetails?.accountHolder,
    },
  ];
  // console.log("REIMBURSMENTBANKDETAILS ", reimbursementBankDetails);
  return (
    <div className="mn-flex column gap-16 bank-info">
      <div className="mn-flex gap-16 column bank-info-details">
        {bankFields.map((field, index) => (
          <MNKeyValuePair
            key={index}
            className="row-item mn-flex gap-8 no-ellipsis"
            keyText={field.keyText}
            value={field.value}
            useCustomStyle={true}
          />
        ))}
      </div>
    </div>
  );
};

export default BankInfo;
