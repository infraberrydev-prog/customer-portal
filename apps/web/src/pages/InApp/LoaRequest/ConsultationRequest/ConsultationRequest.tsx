import { IonLabel } from "@ionic/react";
import "./ConsultationRequest.scss";
import { MNButton } from "components/MNButton/MNButton";
import MNProgressStepper from "components/MNProgressStepper/MNProgressStepper";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { useEffect } from "react";

const ConsultationRequest = () => {
  const { currentStep, setCurrentStep, setTotalSteps } =
    useMNProgressStepperStore();
  useEffect(() => {
    setCurrentStep(3);
    setTotalSteps(4);
  }, []);

  return (
    <div className="loa-request-type-container mn-flex column">
      <MNProgressStepper />
      <div className="loa-request-type-form-title-desc dark mn-flex gap-8">
        <IonLabel className="loa-request-type-form-title bold mn-font-lg"> LOA Consultation Request </IonLabel>
        <IonLabel className="mn-text desc">
          {" "}
          Please make sure that all details are correct{" "}
        </IonLabel>
      </div>
      <div className="mn-flex gap-16 column">
          {/* <MNButton
            className="button-container-loa"
            fill="outline"
            color="primary"
            onClick={() => setCurrentStep(currentStep - 1)}
          >
            <div className="mn-flex column button-content-wrapper">
              <IonLabel className="mn-text desc bold">

              </IonLabel>
              <IonLabel className="medium mn-key-text">

              </IonLabel>
            </div>
          </MNButton> */}
            <IonLabel className="mn-text desc bold">
                Hospital Name
            </IonLabel>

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
