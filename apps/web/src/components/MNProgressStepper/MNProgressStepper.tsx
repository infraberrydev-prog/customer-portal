import { IonLabel, IonProgressBar } from "@ionic/react";

import "./MNProgressStepper.scss";
import { useMNProgressStepperStore } from "./useMNProgressStepperStore";

const MNProgressStepper = () => {
  const {
    // currentStep, 
    // totalSteps,
    displayCurrentStep,
    displayTotalSteps,
  } = useMNProgressStepperStore();

  return (
    <div className="mn-progress-stepper mn-default-holder-container">
      <IonProgressBar
        className="mn-progress-bar"
        value={(displayCurrentStep) / (displayTotalSteps)}
      />
      <IonLabel className="mn-progress-stepper-label">
        {`${displayCurrentStep} / ${displayTotalSteps}`}
      </IonLabel>
    </div>
  );
};

export default MNProgressStepper;
