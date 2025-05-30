import { IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import "./RequestSummaryButtons.scss";

const RequestSummaryButtons = () => {
  const { currentStep, setCurrentStep } = useMNProgressStepperStore();

  const handleNext = () => {
    setCurrentStep(currentStep + 1);
  };

  return (
    <div className="request-summary-buttons-container mn-flex column">
      <MNButton
        size="medium"
        color="primary"
        onClick={() => {
          handleNext();
        }}
      >
        <IonLabel className="next-text">Submit</IonLabel>
      </MNButton>
      <MNButton
        className="neutral"
        fill="outline"
        size="medium"
        onClick={() => {
          setCurrentStep(currentStep - 1);
        }}
      >
        <IonLabel className="previous-text">Previous</IonLabel>
      </MNButton>
    </div>
  );
};

export default RequestSummaryButtons;
