import "./MNWindowPeriodBanner.scss";

import { IonIcon, IonLabel } from "@ionic/react";
import { alertCircleOutline } from "ionicons/icons";
import { addDay } from "utils/global";
import { iPlanWithOtherData } from "utils/lib/planUtils";

interface iWindowPeriodBannerProps {
  plans: iPlanWithOtherData[];
  className?: string;
}

const MNWindowPeriodBanner: React.FC<iWindowPeriodBannerProps> = ({
  plans,
  className,
}) => {
  const elements: JSX.Element[] = [];
  for (let i = 0; i < plans.length; i++) {
    const plan = plans[i];

    elements.push(
      <div className="window-period-warning" key={i}>
        <div className="warning-msg mn-flex row item-center gap-16" key={i}>
          <IonIcon src={alertCircleOutline} className="warning-icon" />
          <IonLabel>
            Your <span className="label-highlight">{plan.description}</span>{" "}
            plan under{" "}
            <span className="label-highlight">Policy No. {plan.policyNo}</span>{" "}
            is currently in the window period. Only emergency benefits are
            covered. Full coverage begins on{" "}
            <span className="label-highlight">
              {addDay(plan.windowEndDate, 1).toUpperCase()}
            </span>
            .
          </IonLabel>
        </div>
      </div>
    );
  }

  return elements.length > 0 ? (
    <div className={`window-period-warning ${className}`}>{elements}</div>
  ) : (
    <></>
  );
};

export default MNWindowPeriodBanner;
