import { IonLabel } from "@ionic/react";
import "./LoaRequestType.scss";
import { MNButton } from "components/MNButton/MNButton";
import { LOA_TYPES } from "../dummy";
import { useState } from "react";
import { useBreakpoint } from "utils/global";
import { useLoaRequestInfoStore } from "../useLoaRequestInfoStore";
import LoaUpload from "../LoaUpload/LoaUpload";
import LoaConsultationRequest from "../LoaConsultationRequest/LoaConsultationRequest";
import LoaRequestSummary from "../LoaRequestSummary/LoaRequestSummary";
import LoaRequestSent from "../LoaRequestSummary/LoaRequestSent/LoaRequestSent";
import LOA_REQUEST_TYPES from "../config";

const LoaRequestType = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const breakpoint = useBreakpoint();
  const { 
    confirmDetailsInfo,
    loaRequestType, 
    setLoaRequestType,
    loaSteps, 
    setLoaSteps,
    loaCurrentStep,
    setLoaCurrentStep,
    setLoaTotalSteps,
  } = useLoaRequestInfoStore();
  const isMobile = breakpoint !== "laptop";

  const handleNext = () => {
    if (loaRequestType?.value === LOA_REQUEST_TYPES.procedure.code) {
      setLoaTotalSteps(5);
    } else {
      setLoaTotalSteps(4);
    }
    setLoaCurrentStep(loaCurrentStep + 1);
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
        LoaConsultationRequest,
        LoaRequestSummary,
        LoaRequestSent,
      ]);
    } else {
      setLoaSteps([
        ...baseSteps,
        LoaConsultationRequest,
        LoaRequestSummary,
        LoaRequestSent,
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
            setLoaCurrentStep(loaCurrentStep - 1);
          }}
        >
          <IonLabel className="previous-text">Previous</IonLabel>
        </MNButton>
      </div>
    </div>
  );
};

export default LoaRequestType;
