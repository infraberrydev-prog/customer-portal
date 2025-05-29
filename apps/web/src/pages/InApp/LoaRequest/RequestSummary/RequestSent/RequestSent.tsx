import { IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import "./RequestSent.scss";
import { useBreakpoint } from "utils/global";
import { EmailIcon } from "assets/index";
import ROUTES_URL from "routes/constants/routes";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";

const RequestSent = () => {
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();

  return (
    <div className={`mm-request-home mn-flex column gap-24 ${breakpoint}`}>
      <div className="icon-container">
        <EmailIcon />
      </div>
      <div className="mn-flex column gap-8">
        <IonLabel className="custom-form-title mn-font-lg bold">
          Your request has been sent
        </IonLabel>
        <IonLabel className="mn-key-value">
          An email update will be sent to you within 5-7 business days.
        </IonLabel>
      </div>
      <div className="mn-flex column gap-12 custom-width-request">
        <MNButton
          // disabled={selectedIndex === null}
          onClick={() => {
            goTo(ROUTES_URL.home.index);
          }}
        >
          Go Back to Homepage
        </MNButton>
        <MNButton
          // disabled={selectedIndex === null}
        //   className="button-previous"
        fill="outline"
        color="primary"
          onClick={() => {
            goTo(ROUTES_URL.notFound);
          }}
        >
          <IonLabel className="dark">View Loa Requests</IonLabel>
        </MNButton>
      </div>
    </div>
  );
};

export default RequestSent;
