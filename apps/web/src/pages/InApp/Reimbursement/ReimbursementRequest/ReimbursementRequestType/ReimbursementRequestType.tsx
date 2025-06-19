import "./ReimbursementRequestType.scss";
import { useState } from "react";
import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { Reimbursement_TYPES } from "../useReimbursmentRequestInfoStore";
import { useReimbursementRequestInfoStore } from "../useReimbursmentRequestInfoStore";

const ReimbursementRequestType = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { 
    currentStep, 
    setCurrentStep,
    displayCurrentStep,
    setDisplayCurrentStep,
  } = useMNProgressStepperStore();  
  const { 
    setReimbursementRequestType,
    setUploadedDocuments,
  } = useReimbursementRequestInfoStore();
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";

  const handleNext = () => {
    setCurrentStep(currentStep + 1);
    setDisplayCurrentStep(displayCurrentStep + 1);
  };

  const handleSelectType = (index: number) => {
    setSelectedIndex(index);
    const selectedType = Reimbursement_TYPES[index];
    setReimbursementRequestType({
      value: selectedType.value,
      title: selectedType.title,
      documents: selectedType.documents,
    });
  };

  return (
    <div
      className={`reimbursement-request-type-container mn-flex column gap-24 ${breakpoint}`}
    >
      <div className="reimbursement-request-type-form-title-desc dark mn-flex gap-8">
        <IonLabel className="reimbursement-request-type-form-title mn-font-lg bold">
          Reimbursement Request
        </IonLabel>
        <IonLabel className="mn-text desc">
          {" "}
          Please select the type of claim for your reimbursement request{" "}
        </IonLabel>
      </div>
      <div className="mn-flex column gap-8">
        {Reimbursement_TYPES.map((reimbursement, index) => (
          <MNButton
            key={index}
            className={`reimbursement-request-type-mm-reimbursement-home-button ${
              selectedIndex === index ? "selected" : ""
            }`}
            fill="outline"
            onClick={() => {
                handleSelectType(index);
                setUploadedDocuments(null);
              }}
          >
            <div className="mn-flex column gap-4 reimbursement-request-type-button-content-wrapper">
              <IonLabel className="mn-text no-weight-16 bold">
                {reimbursement.title}
              </IonLabel>
              <IonLabel className="medium mn-key-text-no-weight">
                {reimbursement.description}
              </IonLabel>
            </div>
          </MNButton>
        ))}
      </div>
      <div className={`mn-flex ${isMobile ? "column" : "row-reverse"} gap-4`}>
        <MNButton
          size="medium"
          color="primary"
          className={!isMobile ? "desktop-continue-button" : ""}
          disabled={selectedIndex === null}
          onClick={() => {
            handleNext();
          }}
        >
          <IonLabel className="next-text"> Next </IonLabel>
        </MNButton>
        <MNButton
          className={!isMobile ? "desktop-continue-button neutral" : "neutral"}
          fill="outline"
          size="medium"
          onClick={() => {
            setCurrentStep(currentStep - 1);
            setDisplayCurrentStep(displayCurrentStep - 1);
          }}
        >
          <IonLabel className="previous-text"> Previous </IonLabel>
        </MNButton>
      </div>
    </div>
  );
};

export default ReimbursementRequestType;
