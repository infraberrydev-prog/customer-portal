import { IonIcon, IonLabel } from "@ionic/react";
import "./HealthGoalsWidget.scss";

import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { arrowForward } from "ionicons/icons";
import { useQuery } from "@tanstack/react-query";
import { getHealthGoals } from "services/healthGoals";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";

const HealthGoalsWidget = () => {
  const breakpoint = useBreakpoint();
  const { goTo } = useNavigateAnimation();

  const { data: healthGoals } = useQuery({
    queryKey: ["GET_HEALTH_GOALS"],
    queryFn: getHealthGoals,
  });

  // console.log("healthGoals -- ", healthGoals);
  return (
    <div className={`home-health-goals ${breakpoint}`}>
      <div className="hhg-title-forward mn-flex item-center between">
        <IonLabel className="hhg-title mn-font-lg dark bold">
          Your Health Goals
        </IonLabel>
        <MNButton
          fill="clear"
          className="forward-btn ion-no-margin ion-no-padding"
          onClick={() => {
            goTo(ROUTES_URL.healthGoals.index);
          }}
        >
          <IonLabel className="hhg-btn-lbl mn-font-m primary">
            View All
          </IonLabel>
          <IonIcon src={arrowForward} color="primary" />
        </MNButton>
      </div>

      <div className="hhg-cards">
        {(healthGoals || []).map((goal, index: number) => {
          return (
            <div
              className="hhg-card mn-card secondary mn-bd-color mn-flex column gap-8"
              key={index}
            >
              <IonLabel className="mn-font-m dark medium">{goal.type}</IonLabel>
              <IonLabel className="mn-font-m dark">{goal.description}</IonLabel>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HealthGoalsWidget;
