import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import "./ReimbursementViewDetails.scss";
import { useBreakpoint } from "utils/global";
import MNBackButton from "components/MNBackButton/MNBackButton";
import { useLocation } from "react-router-dom";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";

import { IonLabel } from "@ionic/react";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";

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
  const { isOona } = useSubdomainStore();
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
              <MNKeyValuePair
                keyText="Principal Account"
                className="no-ellipsis"
                value="Juan S. Dela Cruz"
                useCustomStyle={true}
              />
              <MNKeyValuePair
                keyText="Reimbursement Type"
                className="no-ellipsis"
                value={requestType}
                useCustomStyle={true}
              />
            </div>
          </MNAccordionWrapper>

          {status.toLowerCase() === "approved" && (
            <MNAccordionWrapper
              title="Reimbursement Information"
              defaultOpen={false}
            >
              <div className="mn-flex column gap-8">
                <MNKeyValuePair
                  keyText="Amount"
                  className="no-ellipsis"
                  value="₱ 54,000.00"
                  useCustomStyle={true}
                />
                <MNKeyValuePair
                  keyText="Reference Number"
                  className="no-ellipsis"
                  value="284239485"
                  useCustomStyle={true}
                />
                <MNKeyValuePair
                  keyText="Date"
                  className="no-ellipsis"
                  value="02-JAN-2025 "
                  useCustomStyle={true}
                />
              </div>
            </MNAccordionWrapper>
          )}

          <MNAccordionWrapper title="Member Information" defaultOpen={false}>
            <div className="mn-flex column gap-8">
              <MNKeyValuePair
                keyText="First Name"
                className="no-ellipsis"
                value="Juan"
                useCustomStyle={true}
              />
              <MNKeyValuePair
                keyText="Middle Name"
                className="no-ellipsis"
                value="Santos"
                useCustomStyle={true}
              />
              <MNKeyValuePair
                keyText="Last Name"
                className="no-ellipsis"
                value="Dela Cruz"
                useCustomStyle={true}
              />
              <div className="mn-flex gap-32">
                <MNKeyValuePair
                  keyText="Extension / Suffix"
                  className="no-ellipsis"
                  value=""
                  useCustomStyle={true}
                />
                <MNKeyValuePair
                  keyText="Gender"
                  className="no-ellipsis"
                  value="Male"
                  useCustomStyle={true}
                />
              </div>
              <MNKeyValuePair
                keyText="Date of Birth"
                className="no-ellipsis"
                value="02-JAN-2000"
                useCustomStyle={true}
              />
            </div>
          </MNAccordionWrapper>

          <MNAccordionWrapper title="Card Information" defaultOpen={false}>
            <div className="mn-flex column gap-8">
              <MNKeyValuePair
                keyText="Policy Number"
                className="no-ellipsis"
                value="121250500001"
                useCustomStyle={true}
              />
              <MNKeyValuePair
                keyText="HMO Card Number"
                className="no-ellipsis"
                value="3245 2359 8284 8231"
                useCustomStyle={true}
              />
              <MNKeyValuePair
                keyText="Plan Type"
                className="no-ellipsis"
                value="Gold Dollar"
                useCustomStyle={true}
              />
              <MNKeyValuePair
                keyText="Account Type"
                className="no-ellipsis"
                value="Principal"
                useCustomStyle={true}
              />
              <MNKeyValuePair
                keyText="Mobile Number"
                className="no-ellipsis"
                value="+63 934 255 5234"
                useCustomStyle={true}
              />
              <MNKeyValuePair
                keyText="Email Address"
                className="no-ellipsis"
                value="jhsantos@gmail.com"
                useCustomStyle={true}
              />
            </div>
          </MNAccordionWrapper>

          <MNAccordionWrapper title="Bank Information" defaultOpen={false}>
            <div className="mn-flex column gap-8">
              <MNKeyValuePair
                keyText="Bank Name"
                className="no-ellipsis"
                value="Bank Sentro"
                useCustomStyle={true}
              />
              <MNKeyValuePair
                keyText={isOona ? "Policy Number" : "Account Number"}
                className="no-ellipsis"
                value="3425235983228346"
                useCustomStyle={true}
              />
              <MNKeyValuePair
                keyText="Account Name"
                className="no-ellipsis"
                value="Juan S. Dela Cruz"
                useCustomStyle={true}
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
