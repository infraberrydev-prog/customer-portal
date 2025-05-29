import { IonLabel } from "@ionic/react";
import "./ConsultationRequest.scss";
import { MNButton } from "components/MNButton/MNButton";
import MNProgressStepper from "components/MNProgressStepper/MNProgressStepper";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";

const ConsultationRequest = () => {
  const { currentStep, setCurrentStep } = useMNProgressStepperStore();

  return (
    <div className="loa-request-type-container mn-flex column">
      <MNProgressStepper />
      <div className="loa-request-type-form-title-desc dark mn-flex gap-8">
        <IonLabel className="loa-request-type-form-title bold mn-font-lg">
          LOA Consultation Request
        </IonLabel>
        <IonLabel className="mn-text desc">
          {" "}
          Please make sure that all details are correct{" "}
        </IonLabel>
      </div>
      <div className="mn-flex gap-16 column">
        <IonLabel className="mn-text desc bold">Hospital Name</IonLabel>
      </div>
      <div className="mn-flex column gap-12">
        <MNButton
          className="button-next"
          fill="outline"
          color="primary"
          onClick={() => {
            setCurrentStep(currentStep + 1);
          }}
        >
          <IonLabel className="next-text">Next</IonLabel>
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
    </div>
  );
};

export default ConsultationRequest;
