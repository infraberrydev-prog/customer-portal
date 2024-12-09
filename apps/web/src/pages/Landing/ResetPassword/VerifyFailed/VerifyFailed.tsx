import { memo } from "react";
import "./VerifyFailed.scss";
import { mailOutline } from "ionicons/icons";
import { LinkIcon } from "assets/index";
import { IonIcon } from "@ionic/react";
import { MNButton } from "../../../../components/MNButton/MNButton";
import { useNavigateAnimation } from "../../../../utils/hooks/useNavigateAnimation";
import ROUTES_URL from "../../../../routes/constants/routes";

const VerifyFailed = () => {
  const { goTo } = useNavigateAnimation();

  const backToLogin = () => {
    goTo(ROUTES_URL.landing.index);
  };

  return (
    <div className="verify-failed-contents">
      <div className="verify-failed-card mn-card secondary mn-border-color">
        <div className="form-icon">
          <LinkIcon />
        </div>
        <div className="form-title-desc dark">
          <div className="form-title">This link has expired.</div>
          <div className="form-desc">
            If you need further access, please request a new link or contact
            support:
            <div className="form-contactus">
              <IonIcon icon={mailOutline} />
              <a href="" className="">
                mediflex_contactus@medilink.com.
              </a>
            </div>
          </div>
        </div>
        <div className="form-fields">
          <MNButton className="contact-btn-submit" onClick={backToLogin}>
            Back to Home
          </MNButton>
        </div>
      </div>
    </div>
  );
};

export default memo(VerifyFailed);
