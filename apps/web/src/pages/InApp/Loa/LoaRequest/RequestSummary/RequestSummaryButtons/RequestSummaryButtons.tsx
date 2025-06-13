import { IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import "./RequestSummaryButtons.scss";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";
import CancelRequestDialog from "../CancelRequestDialog/CancelRequestDialog";

const RequestSummaryButtons = () => {
  const { currentStep, setCurrentStep } = useMNProgressStepperStore();
  const breakpoint = useBreakpoint();
  const { showDialog } = useMNDialogStore();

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
        }}
      >
        <IonLabel className="next-text">Submit</IonLabel>
      </MNButton>
      <MNButton
        className={!isMobile ? 'desktop-continue-button neutral' : 'neutral'}
        fill="outline"
        size="medium"
        onClick={() => {
          //setCurrentStep(currentStep - 1);
          showDialog({
            dialogComponent: (
              <CancelRequestDialog />
            ),
            hideCloseBtn: true,
          });
        }}
      >
        <IonLabel className="previous-text">Previous</IonLabel>
      </MNButton>
    </div>
  );
};

export default RequestSummaryButtons;
