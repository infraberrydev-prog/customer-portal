import { IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import "./RequestSummaryButtons.scss";
import { useBreakpoint } from "utils/global";
import { useLoaRequestInfoStore } from "../../useLoaRequestInfoStore";
import { useFormsStore } from "stores/global/forms";

const RequestSummaryButtons = () => {
  const {
    submitLoaInfo,
    loaCurrentStep,
    setLoaCurrentStep,
  } = useLoaRequestInfoStore();
  const breakpoint = useBreakpoint();
  const { setFormLoading } = useFormsStore();

  const handleNext = () => {
    console.log(submitLoaInfo,'--submitted loa structure');
    setFormLoading(false);
    setLoaCurrentStep(loaCurrentStep + 1);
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
          setLoaCurrentStep(loaCurrentStep + 1);
        }}
      >
        <IonLabel className="next-text">Submit</IonLabel>
      </MNButton>
      <MNButton
        className={!isMobile ? 'desktop-continue-button neutral' : 'neutral'}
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
