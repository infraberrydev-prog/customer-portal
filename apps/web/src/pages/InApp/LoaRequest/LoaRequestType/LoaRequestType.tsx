import { IonLabel } from "@ionic/react";
import "./LoaRequestType.scss";
import { MNButton } from "components/MNButton/MNButton";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { LOA_TYPES } from "../dummy";
import { useEffect, useState } from "react";
import { useBreakpoint } from "utils/global";
import { useLoaRequestInfoStore } from "../useLoaRequestInfoStore";

const LoaRequestType = () => {
  const { currentStep, setCurrentStep, setTotalSteps } =
    useMNProgressStepperStore();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const breakpoint = useBreakpoint();
  const { loaRequestType, setLoaRequestType } = useLoaRequestInfoStore();

  const handleNext = () => {
    if (selectedIndex !== null) {
      const selectedType = LOA_TYPES[selectedIndex];
      setLoaRequestType({
        value: selectedType.value,
        title: selectedType.title,
      });

      if (LOA_TYPES[selectedIndex].value === "op_lab") {
        setTotalSteps(5);
      }
    }

    setCurrentStep(currentStep + 1);
  };

  useEffect(() => {
    console.log("loaRequestType--", loaRequestType);
  }, [loaRequestType]);

  return (
    <div
      className={`loa-request-type-container mn-flex column gap-24 ${breakpoint}`}
    >
      <div className="loa-request-type-form-title-desc dark mn-flex gap-8">
        <IonLabel className="loa-request-type-form-title bold mn-font-lg">
          LOA Request
        </IonLabel>
        <IonLabel className="mn-text desc">
          {" "}
          Please select the type of claim for your reimbursement request{" "}
        </IonLabel>
      </div>
      <div className="mn-flex gap-16 column">
        {LOA_TYPES.map((loa, index) => (
          <MNButton
            key={index}
            className={` loa-request-type-mm-loa-home-button ${
              selectedIndex === index ? "selected" : ""
            }`}
            fill="outline"
            onClick={() => setSelectedIndex(index)}
          >
            <div className="mn-flex column gap-4 loa-request-type-button-content-wrapper align-left">
              <IonLabel className="mn-text desc bold">{loa.title}</IonLabel>
              <IonLabel className="medium mn-key-text">
                {loa.description}
              </IonLabel>
            </div>
          </MNButton>
        ))}
      </div>
      <div className="mn-flex column gap-12">
        <MNButton
          className="button-next"
          fill="outline"
          color="primary"
          disabled={selectedIndex === null}
          onClick={() => {
            handleNext();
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

export default LoaRequestType;
