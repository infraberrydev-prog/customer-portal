import { IonLabel, IonImg, IonIcon } from "@ionic/react";
import "./GuestView.scss";
import GuestBanner from "./GuestBanner/GuestBanner";
import { useBreakpoint } from "../../../../utils/global";
import PHicon from "assets/genericPNG/phil-health-Icon.png";
import { MNButton } from "components/MNButton/MNButton";
import ROUTES_URL from "routes/constants/routes";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { chevronForward } from "ionicons/icons";

const GuestView = () => {
  const { goTo } = useNavigateAnimation();
  const breakpoint = useBreakpoint();

  return (
    <div className={`guest-home ${breakpoint}`}>
      <div className="gc-banner-cntr">
        <GuestBanner />
        <MNButton
          fill="outline"
          className="learn-konsulta-btn"
          onClick={() => {}}
          children={
            <>
              Learn more about Konsulta &nbsp;
              <IonIcon src={chevronForward} />
            </>
          }
        />
      </div>

      <div className="guest-welcome-content">
        <div className="guest-content mn-card secondary mn-bd-color">
          <IonLabel className="guest-content-title">
            What is PhilHealth Konsulta?
          </IonLabel>
          <div className="guest-content-desc">
            <IonLabel className="gc-desc-title">
              <IonImg className="guest-icon" src={PHicon} />
              What is PhilHealth Konsulta?
            </IonLabel>
            <div className="gc-desc-text">
              A comprehensive outpatient benefits as mandated by the. Universal
              Health Care Law. UHC ensures that all Filipinos are guaranteed
              equitable access to quality and affordable health care goods and
              services, and protected against financial risks.. &nbsp;
              <a href="#">Read More</a>
            </div>
          </div>
          <div className="gc-actions">
            <MNButton
              onClick={() => goTo(ROUTES_URL.konsultaProfile.index)}
              children={
                <>
                  Be a Konsulta Member&nbsp;
                  <IonIcon src={chevronForward} size="small" />
                </>
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuestView;
