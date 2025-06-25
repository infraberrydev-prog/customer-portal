import { IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import "./RequestSummaryButtons.scss";
import { useBreakpoint } from "utils/global";
import { useLoaRequestInfoStore } from "../../useLoaRequestInfoStore";
import {
  sendLoaRequest,
  SubmitLoaRequest,
} from "services/loa-reimbursement/loaRequest";
import { useFormsStore } from "stores/global/forms";

const RequestSummaryButtons = () => {
  const { submitLoaAPIInfo, loaCurrentStep, setLoaCurrentStep } =
    useLoaRequestInfoStore();
  const breakpoint = useBreakpoint();
  const { setFormLoading } = useFormsStore();

  const handleNext = async (data: SubmitLoaRequest | null) => {
    if (!data) {
      return;
    }

    try {
      setFormLoading(true);
      await sendLoaRequest(data);
      setLoaCurrentStep(loaCurrentStep + 1);
    } catch (error) {
      console.error("LOA submission failed:", error);
    } finally {
      setFormLoading(false);
    }
  };
  const isMobile = breakpoint !== "laptop";

  return (
    <div className={`mn-flex ${isMobile ? "column" : "row-reverse"} gap-4`}>
      <MNButton
        size="medium"
        color="primary"
        className={!isMobile ? "desktop-continue-button" : ""}
        isFormComponent={true}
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
          setLoaCurrentStep(loaCurrentStep - 1);
        }}
      >
        <IonLabel className="previous-text">Previous</IonLabel>
      </MNButton>
    </div>
  );
};

export default RequestSummaryButtons;
