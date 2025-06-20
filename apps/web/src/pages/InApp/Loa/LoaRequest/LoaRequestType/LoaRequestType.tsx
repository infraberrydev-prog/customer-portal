import { IonLabel } from "@ionic/react";
import "./LoaRequestType.scss";
import { MNButton } from "components/MNButton/MNButton";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { LOA_TYPES } from "../dummy";
import { useState } from "react";
import { useBreakpoint } from "utils/global";
import { useLoaRequestInfoStore } from "../useLoaRequestInfoStore";
import LoaUpload from "../LoaUpload/LoaUpload";
import ConsultationRequest from "../ConsultationRequest/ConsultationRequest";
import RequestSummaryParent from "../RequestSummary/RequestSummaryParent";
import RequestSent from "../RequestSummary/RequestSent/RequestSent";
import LOA_REQUEST_TYPES from "../config";

const LoaRequestType = () => {
  const { 
    currentStep, 
    setCurrentStep, 
    setTotalSteps,
    displayCurrentStep,
    setDisplayCurrentStep,
    setDisplayTotalSteps,
  } = useMNProgressStepperStore();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const breakpoint = useBreakpoint();
  const { 
    confirmDetailsInfo,
    loaRequestType, 
    setLoaRequestType,
    loaSteps, 
    setLoaSteps,
  } = useLoaRequestInfoStore();
  const isMobile = breakpoint !== "laptop";

  const handleNext = () => {
    if (loaRequestType?.value === LOA_REQUEST_TYPES.procedure.code) {
      setTotalSteps(5);
      setDisplayTotalSteps(3);
    } else {
      setTotalSteps(4);
      setDisplayTotalSteps(2);
    }
    setCurrentStep(currentStep + 1);
    setDisplayCurrentStep(displayCurrentStep + 1);
  };

  const handleSelectType = (index: number) => {
    setSelectedIndex(index);
    const selectedType = LOA_TYPES[index];
    setLoaRequestType({
      value: selectedType.value,
      title: selectedType.title,
    });
    

    const baseSteps = loaSteps.slice(0, 3);

    if (selectedType.value === LOA_REQUEST_TYPES.procedure.code) {
      setLoaSteps([
        ...baseSteps,
        LoaUpload,
        ConsultationRequest,
        RequestSummaryParent,
        RequestSent,
      ]);
    } else {
      setLoaSteps([
        ...baseSteps,
        ConsultationRequest,
        RequestSummaryParent,
        RequestSent,
      ]);
    }
  };

  return (
    <div
      className={`loa-request-type-container mn-flex column gap-24 ${breakpoint}`}
    >
      <div className="loa-request-type-form-title-desc dark mn-flex gap-8">
        <IonLabel className="loa-request-type-form-title mn-font-lg bold">
          Request LOA
        </IonLabel>
        <IonLabel className="mn-text description">
          {" "}
          Please select the type of claim for your LOA request{" "}
        </IonLabel>
      </div>
      <div className="mn-flex column loa-request-type-custom-gap">
      {LOA_TYPES.filter(loa => {
          if (loa.value === 'maternity') {
            return confirmDetailsInfo?.memberInformation?.gender === 'F';
          }
          return true;
        }).map((loa, index) => (
          <MNButton
            key={index}
            className={`loa-request-type-mm-loa-home-button ${
              selectedIndex === index ? "selected" : ""
            }`}
            fill="outline"
            onClick={() => handleSelectType(index)}
          >
            <div className="mn-flex column loa-request-type-button-content-wrapper align-left">
              <IonLabel className="mn-text no-weight-16 bold">
                {loa.title}
              </IonLabel>
              <IonLabel className="medium mn-key-text-no-weight">
                {loa.description}
              </IonLabel>
            </div>
          </MNButton>
        ))}
      </div>
      <div className={`mn-flex ${isMobile ? 'column' : 'row-reverse'} gap-4`}>
        <MNButton
          size="medium"
          color="primary"
          disabled={selectedIndex === null}
          className={!isMobile ? 'desktop-continue-button' : ''}
          onClick={() => {
            handleNext();
          }}
        >
          <IonLabel className="next-text">Next</IonLabel>
        </MNButton>
        <MNButton
          className={!isMobile ? 'desktop-continue-button neutral' : 'neutral'}
          fill="outline"
          size="medium"
          onClick={() => {
            setCurrentStep(currentStep - 1);
            setDisplayCurrentStep(displayCurrentStep - 1);
          }}
        >
          <IonLabel className="previous-text">Previous</IonLabel>
        </MNButton>
      </div>
    </div>
  );
};

export default LoaRequestType;
