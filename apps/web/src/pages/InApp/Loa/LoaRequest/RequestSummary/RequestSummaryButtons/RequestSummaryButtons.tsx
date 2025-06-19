import { IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import "./RequestSummaryButtons.scss";
import { useBreakpoint } from "utils/global";

const RequestSummaryButtons = () => {
  const { currentStep, setCurrentStep } = useMNProgressStepperStore();
  const breakpoint = useBreakpoint();

  const handleNext = () => {
    setCurrentStep(currentStep + 1);
  };

  const isMobile = breakpoint !== "laptop";

  return (
    <div className={`mn-flex ${isMobile ? 'column' : 'row-reverse'} gap-4`}>
      <MNButton
        size="medium"
        color="primary"
        className={!isMobile ? 'desktop-continue-button' : ''}
        onClick={() => {
          handleNext();
          setCurrentStep(currentStep + 1);
        }}
      >
        <IonLabel className="next-text">Submit</IonLabel>
      </MNButton>
      <MNButton
        className={!isMobile ? 'desktop-continue-button neutral' : 'neutral'}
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
