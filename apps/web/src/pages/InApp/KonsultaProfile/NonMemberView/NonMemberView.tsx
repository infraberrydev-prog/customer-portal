import { IonLabel, IonImg, IonIcon } from "@ionic/react";
import "./NonMemberView.scss";
import { useBreakpoint } from "../../../../utils/global";
import PHicon from "assets/genericPNG/phil-health-Icon.png";
import ROUTES_URL from "routes/constants/routes";
import { chevronForward } from "ionicons/icons";
import { MNButton } from "../../../../components/MNButton/MNButton";
//import { useNavigateAnimation } from "../../../../utils/hooks/useNavigateAnimation";

const NonMemberView = () => {
  const breakpoint = useBreakpoint();
  //const { goTo } = useNavigateAnimation();

  return (
    <div className={`guest-home ${breakpoint}`}>
      <div className="guest-welcome-content">
        <div className="guest-content mn-card secondary mn-bd-color">
          <IonLabel className="guest-content-title">
            What is PhilHealth Konsulta?
          </IonLabel>
          <div className="guest-content-desc">
            <IonLabel className="gc-desc-title">
              <IonImg className="guest-icon" src={PHicon} />
              PhilHealth Konsulta
            </IonLabel>
            <div className="gc-desc-text">
              A comprehensive outpatient benefits as mandated by the. Universal
              Health Care Law. UHC ensures that all Filipinos are guaranteed
              equitable access to quality and affordable health care goods and
              services, and protected against financial risks.. &nbsp;
              <a href="https://www.philhealth.gov.ph/konsulta/" target="_blank">
                Read More
              </a>
            </div>
          </div>
          <div className="gc-actions">
            <MNButton
              onClick={() => {
                window.open(ROUTES_URL.member.index, "_blank");
              }}
              disabled={true} // todo: temp disable - https://medilinknetwork.atlassian.net/browse/PHILG-2315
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

export default NonMemberView;
