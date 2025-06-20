import { IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import "./RequestSummaryButtons.scss";
import { useBreakpoint } from "utils/global";
import { useLoaRequestInfoStore } from "../../useLoaRequestInfoStore";
import {
  sendLoaRequest,
  SubmitLoaRequest,
} from "services/loa-reimbursement/loaRequest";

const RequestSummaryButtons = () => {
  const { currentStep, setCurrentStep } = useMNProgressStepperStore();
  const { submitLoaAPIInfo } =
    useLoaRequestInfoStore();
  const breakpoint = useBreakpoint();

  const handleNext = async (data: SubmitLoaRequest | null) => {
    console.log(submitLoaAPIInfo, "--submitted loa structureasasdasd");
    console.log(data, "--submitted loa structure");
    if (!data) {
      return;
    }

    try {
      await sendLoaRequest(data);
      setCurrentStep(currentStep + 1);
    } catch (error) {
      console.error("LOA submission failed:", error);
    }
  };

  const isMobile = breakpoint !== "laptop";

  return (
    <div className={`mn-flex ${isMobile ? "column" : "row-reverse"} gap-4`}>
      <MNButton
        size="medium"
        color="primary"
        className={!isMobile ? "desktop-continue-button" : ""}
        onClick={() => {
          handleNext(submitLoaAPIInfo);
          // setCurrentStep(currentStep + 1);
        }}
      >
        <IonLabel className="next-text">Submit</IonLabel>
      </MNButton>
      <MNButton
        className={!isMobile ? "desktop-continue-button neutral" : "neutral"}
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
