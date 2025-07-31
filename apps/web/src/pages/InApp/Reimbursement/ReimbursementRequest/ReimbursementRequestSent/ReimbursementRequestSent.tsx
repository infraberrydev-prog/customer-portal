import "./ReimbursementRequestSent.scss";
import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "utils/global";
import { EmailIcon } from "assets/index";
import { MNButton } from "components/MNButton/MNButton";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useReimbursementRequestInfoStore } from "../useReimbursmentRequestInfoStore";
import ROUTES_URL from "routes/constants/routes";

const ReimbursementRequestSent = () => {
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();
  const { setReimbursementCurrentStep, cleanUpStore } = useReimbursementRequestInfoStore();

  return (
    <div className={`mm-request-reimbursement-sent mn-flex column gap-24 ${breakpoint}`}>
      <div className="icon-container">
        <EmailIcon />
      </div>
      <div className="mn-flex column gap-8">
        <IonLabel className="custom-form-title mn-font-lg bold">
          Your request has been sent
        </IonLabel>
        <IonLabel className="mn-key-value">
          We'll notify you by email about your request status. You can also
          track it on the Reimbursements page.
        </IonLabel>
      </div>
      <div className={`mn-flex row-reverse gap-12 btns ${breakpoint}`}>
        <MNButton
          size="medium"
          color="primary"
          onClick={() => {
            setReimbursementCurrentStep(0);
            cleanUpStore();
            goTo(ROUTES_URL.home.index);
          }}
        >
          Go Back to Homepage
        </MNButton>
        <MNButton
          fill="outline"
          size="medium"
          onClick={() => {
            setReimbursementCurrentStep(0);
            cleanUpStore();
            goTo(ROUTES_URL.reimbursement.view);
          }}
        >
          <IonLabel className="primary">View Reimbursement Requests</IonLabel>
        </MNButton>
      </div>
    </div>
  );
};

export default ReimbursementRequestSent;
