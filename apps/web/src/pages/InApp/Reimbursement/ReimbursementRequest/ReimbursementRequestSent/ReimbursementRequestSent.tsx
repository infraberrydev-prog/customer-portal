import "./ReimbursementRequestSent.scss";
import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "utils/global";
import { EmailIcon } from "assets/index";
import { MNButton } from "components/MNButton/MNButton";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";

const ReimbursementRequestSent = () => {
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();

  const isMobile = breakpoint !== "laptop";

  return (
    <div className={`mm-request-sent mn-flex column gap-24 ${breakpoint}`}>
      <div className="icon-container">
        <EmailIcon />
      </div>
      <div className="mn-flex column gap-8">
        <IonLabel className="custom-form-title mn-font-lg bold">
          Your request has been sent
        </IonLabel>
        <IonLabel className="mn-key-value">
          We will notify you by email about your request status. You can also
          track it on the Reimbursements page.
        </IonLabel>
      </div>
      <div
        className={`mn-flex w-full ${
          isMobile ? "column" : "row-reverse"
        } gap-4`}
      >
        <MNButton
          size="medium"
          color="primary"
          onClick={() => {
            goTo(ROUTES_URL.home.index);
          }}
        >
          Go Back to Homepage
        </MNButton>
        <MNButton
          fill="outline"
          size="medium"
          onClick={() => {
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
