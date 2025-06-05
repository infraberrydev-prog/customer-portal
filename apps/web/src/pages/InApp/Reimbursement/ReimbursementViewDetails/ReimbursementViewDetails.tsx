import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import "./ReimbursementViewDetails.scss";
import { useBreakpoint } from "utils/global";
import MNBackButton from "components/MNBackButton/MNBackButton";
import { useLocation } from "react-router-dom";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import { IonLabel } from "@ionic/react";

interface ReimbursementViewDetailsProps {
  requestType: string;
  requestId: string;
  status: string;
}

const ReimbursementViewDetails: React.FC = () => {
  const location = useLocation();
  const { requestType, requestId, status } =
    location.state as ReimbursementViewDetailsProps;
  const breakpoint = useBreakpoint();
  return (
    <MNPageNavAnimation>
      <div className={`reimbursement-details-page ${breakpoint}`}>
        <MNBackButton label="Back" />
        <div
          className={`reimbursement-details-container ${breakpoint} mn-flex column gap-16`}
        >
          <div className="mn-flex column">
            <IonLabel className="confirm-details-form-title mn-font-lg bold">
              {requestType}
            </IonLabel>
            <IonLabel className="confirm-details-form-title mn-font-lg bold">
              {`#${requestId}`}
            </IonLabel>

            <div className={` mn-status-container ${status.toLowerCase()}`}>
              {status}
            </div>
          </div>
          <MNAccordionWrapper title="Requestor" defaultOpen={true}>
            <div className="mn-flex column gap-8">
              <KeyValuePair
                keyText="Principal Account"
                className="no-ellipsis"
                value="Juan S. Dela Cruz"
              />
              <KeyValuePair
                keyText="Reimbursement Type"
                className="no-ellipsis"
                value={requestType}
              />
            </div>
          </MNAccordionWrapper>

          {status.toLowerCase() === "approved" && (
            <MNAccordionWrapper
              title="Reimbursement Information"
              defaultOpen={true}
            >
              <div className="mn-flex column gap-8">
                <KeyValuePair
                  keyText="Amount"
                  className="no-ellipsis"
                  value="₱ 54,000.00"
                />
                <KeyValuePair
                  keyText="Reference Number"
                  className="no-ellipsis"
                  value="284239485"
                />
                <KeyValuePair
                  keyText="Date"
                  className="no-ellipsis"
                  value="02-JAN-2025 "
                />
              </div>
            </MNAccordionWrapper>
          )}

          <MNAccordionWrapper title="Member Information" defaultOpen={true}>
            <div className="mn-flex column gap-8">
              <KeyValuePair
                keyText="First Name"
                className="no-ellipsis"
                value="Juan"
              />
              <KeyValuePair
                keyText="Middle Name"
                className="no-ellipsis"
                value="Santos"
              />
              <KeyValuePair
                keyText="Last Name"
                className="no-ellipsis"
                value="Dela Cruz"
              />
              <div className="mn-flex gap-32">
                <KeyValuePair
                  keyText="Extension / Suffix"
                  className="no-ellipsis"
                  value="N/A"
                />
                <KeyValuePair
                  keyText="Gender"
                  className="no-ellipsis"
                  value="Male"
                />
              </div>
              <KeyValuePair
                keyText="Date of Birth"
                className="no-ellipsis"
                value="02-JAN-2000"
              />
            </div>
          </MNAccordionWrapper>

          <MNAccordionWrapper title="Card Information" defaultOpen={true}>
            <div className="mn-flex column gap-8">
              <KeyValuePair
                keyText="Policy Number"
                className="no-ellipsis"
                value="121250500001"
              />
              <KeyValuePair
                keyText="HMO Card Number"
                className="no-ellipsis"
                value="3245 2359 8284 8231"
              />
              <KeyValuePair
                keyText="Plan Type"
                className="no-ellipsis"
                value="Gold Dollar"
              />
              <KeyValuePair
                keyText="Account Type"
                className="no-ellipsis"
                value="Principal"
              />
              <KeyValuePair
                keyText="Mobile Number"
                className="no-ellipsis"
                value="+63 934 255 5234"
              />
              <KeyValuePair
                keyText="Email Address"
                className="no-ellipsis"
                value="jhsantos@gmail.com"
              />
            </div>
          </MNAccordionWrapper>

          <MNAccordionWrapper title="Bank Information" defaultOpen={true}>
            <div className="mn-flex column gap-8">
              <KeyValuePair
                keyText="Bank Name"
                className="no-ellipsis"
                value="Bank Sentro"
              />
              <KeyValuePair
                keyText="Account Number"
                className="no-ellipsis"
                value="3425235983228346"
              />
              <KeyValuePair
                keyText="Account Name"
                className="no-ellipsis"
                value="Juan S. Dela Cruz"
              />
            </div>
          </MNAccordionWrapper>

          <MNAccordionWrapper title="Uploaded Documents" defaultOpen={false}>
            <div className="mn-flex column gap-8"></div>
          </MNAccordionWrapper>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default ReimbursementViewDetails;
