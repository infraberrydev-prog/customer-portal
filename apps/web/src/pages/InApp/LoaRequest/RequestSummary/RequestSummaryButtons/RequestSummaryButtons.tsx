import { IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";

const RequestSummaryButtons = () => {
const{currentStep,setCurrentStep} = useMNProgressStepperStore();

  const handleNext = () => {
    // setConfirmDetailsInfo(memberDetails);

    setCurrentStep(currentStep + 1);
  };

  return (
    <div className="mn-flex column gap-12">
      <MNButton
        className="button-next"
        fill="outline"
        color="primary"
        onClick={() => {
          handleNext();
        }}
      >
        <IonLabel className="next-text">Submit</IonLabel>
      </MNButton>
      <MNButton
        className="button-previous"
        fill="outline"
        color="primary"
        onClick={() => {
          setCurrentStep(currentStep - 1);
        }}
      >
        <IonLabel className="previous-text">Previous</IonLabel>
      </MNButton>
    </div>
  );
};

export default RequestSummaryButtons
