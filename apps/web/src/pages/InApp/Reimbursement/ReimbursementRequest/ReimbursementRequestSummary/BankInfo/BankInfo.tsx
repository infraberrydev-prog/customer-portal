import "./BankInfo.scss";
import { useReimbursementRequestInfoStore } from "../../useReimbursmentRequestInfoStore";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useBreakpoint } from "utils/global";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";

const BankInfo = () => {
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";
  const { reimbursementBankDetailsInfo } = useReimbursementRequestInfoStore();
  const { isOona } = useSubdomainStore();
  const bankFields = [
    {
      keyText: "Bank Name",
      value: reimbursementBankDetailsInfo?.bankName?.label,
    },
    {
      keyText: isOona ? "Policy Number" : "Account Number",
      value: reimbursementBankDetailsInfo?.accountNumber,
    },
    {
      keyText: "Account Name",
      value: reimbursementBankDetailsInfo?.accountName,
    },
  ];
  return (
    <div className="mn-flex column gap-16 bank-info">
      {isMobile ? (
        <div className="mn-flex gap-16 column bank-info-details">
          {bankFields.map((field, index) => (
            <MNKeyValuePair
              key={index}
              className="row-item mn-flex gap-8"
              keyText={field.keyText}
              value={field.value}
              useCustomStyle={true}
            />
          ))}
        </div>
      ) : (
        <div className="mn-flex gap-16 column bank-info-details">
          {bankFields.reduce((acc: JSX.Element[], field, index) => {
            if (index % 2 === 0) {
              const nextField = bankFields[index + 1];
              acc.push(
                <div key={`row-${index}`} className="mn-flex row between">
                  <MNKeyValuePair
                    className="custom-item mn-flex"
                    keyText={field.keyText}
                    value={field.value}
                    useCustomStyle={true}
                  />
                  {nextField && (
                    <MNKeyValuePair
                      className="custom-item mn-flex"
                      keyText={nextField.keyText}
                      value={nextField.value}
                      useCustomStyle={true}
                    />
                  )}
                </div>
              );
            }
            return acc;
          }, [])}
        </div>
      )}
    </div>
  );
};

export default BankInfo;
