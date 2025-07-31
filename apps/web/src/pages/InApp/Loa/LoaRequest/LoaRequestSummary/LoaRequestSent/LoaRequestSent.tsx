import "./LoaRequestSent.scss";
import { IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import { useBreakpoint } from "utils/global";
import { EmailIcon } from "assets/index";
import ROUTES_URL from "routes/constants/routes";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useLoaRequestInfoStore } from "../../useLoaRequestInfoStore";

const LoaRequestSent = () => {
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();
  const { setLoaCurrentStep, cleanUpStore } = useLoaRequestInfoStore();
  const isMobile = breakpoint !== "laptop";

  return (
    <div className={`mm-request-loa-sent mn-flex column gap-24 ${breakpoint}`}>
      <div className="icon-container">
        <EmailIcon />
      </div>
      <div className="mn-flex column gap-8">
        <IonLabel className="custom-form-title mn-font-lg bold">
          Your request has been sent
        </IonLabel>
        <IonLabel className="mn-key-value">
        We’ll notify you by email about your request status. You can also track it on the LOA Requests page.
        </IonLabel>
      </div>
      <div className={`mn-flex w-full ${isMobile ? 'column' : 'row-reverse'} gap-4`}>
        <MNButton
          size="medium"
          color="primary"
          onClick={() => {
            setLoaCurrentStep(0);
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
            setLoaCurrentStep(0);
            cleanUpStore();
            goTo(ROUTES_URL.loa.view);
          }}
        >
          <IonLabel className="primary">View LOA Requests</IonLabel>
        </MNButton>
      </div>
    </div>
  );
};

export default LoaRequestSent;
