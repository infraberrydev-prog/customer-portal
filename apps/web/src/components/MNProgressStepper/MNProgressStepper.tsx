import { IonLabel, IonProgressBar } from "@ionic/react";

import "./MNProgressStepper.scss";
import { useMNProgressStepperStore } from "./useMNProgressStepperStore";

const MNProgressStepper = () => {
  const { currentStep, totalSteps } = useMNProgressStepperStore();

  return (
    <div className="mn-progress-stepper mn-default-holder-container">
      <IonProgressBar
        className="mn-progress-bar"
        value={(currentStep - 1) / (totalSteps - 1)}
      />
      <IonLabel className="mn-progress-stepper-label">
        {`${currentStep}/${totalSteps}`}
      </IonLabel>
    </div>
  );
};

export default MNProgressStepper;
