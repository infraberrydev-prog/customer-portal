import "./AccountDetails.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "utils/global";
import MNBackButton from "components/MNBackButton/MNBackButton";
import AccountDetailsWidget from "./AccountDetailsWidget/AccountDetailsWidget";
import AccountTransactionTable from "./AccountTransactionTable/AccountTransactionTable";
import { IonLabel } from "@ionic/react";

export interface AccountTransactions {
  id: number;
  type: string;
  transactionId: number;
  item: string;
  merchant: string;
  amount: string;
  transactionDate: string;
}

const AccountDetails = () => {
  const breakpoint = useBreakpoint();
  const status = "active"; // deactivated
  return (
    <MNPageNavAnimation>
      <div className={`in-app-main-screen ${breakpoint}`}>
        <div className={`account-details-page ${breakpoint}`}>
          <div className="account-details-breadcrum">
            <MNBackButton label="Back to Health Goals" />
          </div>
          <div className="account-details-container">
            <div className="account-details-title">Account Details</div>
            <div className="account-details-text">
              View the account details below.
            </div>
            <div className="account-details-content">
              <div className="account-details-content-row">
                <div className="account-details-content-col">
                  <IonLabel className="ac-label">Name</IonLabel>
                  <IonLabel className="ac-value">Andrew B. Macapagal</IonLabel>
                </div>
                <div className="account-details-content-col">
                  <IonLabel className="ac-label">Status</IonLabel>
                  <div className="ac-value">
                    <IonLabel className={`mn-status-container ${status}`}>
                      Active
                    </IonLabel>
                  </div>
                </div>
              </div>

              <div className="account-details-content-row">
                <div className="account-details-content-col">
                  <IonLabel className="ac-label">Gender</IonLabel>
                  <IonLabel className="ac-value">Male</IonLabel>
                </div>
                <div className="account-details-content-col">
                  <IonLabel className="ac-label">Birthdate</IonLabel>
                  <IonLabel className="ac-value">March 21 1995</IonLabel>
                </div>
              </div>

              <div className="account-details-content-row">
                <div className="account-details-content-col">
                  <IonLabel className="ac-label">Employee ID No.</IonLabel>
                  <IonLabel className="ac-value">324-22</IonLabel>
                </div>
                {/* <div className="account-details-content-col">
                  <IonLabel className="ac-label">Birthdate</IonLabel>
                  <IonLabel className="ac-value">March 21 1995</IonLabel>
                </div> */}
              </div>

              <div className="account-details-content-row">
                <div className="account-details-content-col">
                  <IonLabel className="ac-label">Job Level</IonLabel>
                  <IonLabel className="ac-value">Job Level 1</IonLabel>
                </div>
                <div className="account-details-content-col">
                  <IonLabel className="ac-label">Position</IonLabel>
                  <IonLabel className="ac-value">Senior Employee</IonLabel>
                </div>
              </div>

              <div className="account-details-content-row">
                <div className="account-details-content-col">
                  <IonLabel className="ac-label">Disbursed Amount</IonLabel>
                  <IonLabel className="ac-value">₱5,000.00</IonLabel>
                </div>
                <div className="account-details-content-col">
                  <IonLabel className="ac-label">Frequency</IonLabel>
                  <IonLabel className="ac-value">Monthly</IonLabel>
                </div>
              </div>
            </div>
          </div>
          <AccountDetailsWidget />
          <AccountTransactionTable />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default AccountDetails;
