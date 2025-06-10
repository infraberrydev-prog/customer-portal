import "./ReimbursementHome.scss";
import { useState } from "react";
import { IonLabel } from "@ionic/react";
import { useBreakpoint } from "utils/global";
import { MNButton } from "components/MNButton/MNButton";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { useReimbursementRequestInfoStore, ReimbursementRequestor } from "../useReimbursmentRequestInfoStore";

export const Person: ReimbursementRequestor[] = [
  {
    name: "Juan Santos Dela Cruz",
    type: "Principal Account",
  },
  {
    name: "Maria Cruz Garcia Jr.",
    type: "Dependent",
  },
  {
    name: "Antonio Reyes Santos",
    type: "Dependent (Minor)",
  },
];

const ReimbursementHome = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { setCurrentStep, setTotalSteps } = useMNProgressStepperStore();
  const breakpoint = useBreakpoint();
  const { setReimbursementRequestor } = useReimbursementRequestInfoStore();


  const isMobile = breakpoint !== "laptop";

  return (
    <div className={`mm-reimbursement-home mn-flex column gap-24 ${breakpoint}`}>
      <div className="mn-flex column gap-8">
        <IonLabel className="custom-form-name mn-font-lg bold">
          Reimbursement Request
        </IonLabel>
        <IonLabel className="mn-text type">
          Who is this reimbursement request for?
        </IonLabel>
      </div>

      <div className="mn-flex gap-16 column">
        {Person.map((person, index) => (
          <MNButton
            key={index}
            className={`mm-reimbursement-home-button ${
              selectedIndex === index ? "selected" : ""
            }`}
            fill="outline"
            onClick={() => {
              setSelectedIndex(index);
              setReimbursementRequestor(person);
            }}
          >
            <div className="mn-flex column gap-4 button-content-wrapper align-left">
              <IonLabel className="mn-text no-weight-16 bold">
                {person.name}
              </IonLabel>
              <IonLabel className="medium mn-key-text-no-weight">
                {person.type}
              </IonLabel>
            </div>
          </MNButton>
        ))}
      </div>
      <MNButton
        className={!isMobile ? "desktop-continue-button" : ""}
        disabled={selectedIndex === null}
        onClick={() => {
          setCurrentStep(1);
          setTotalSteps(5);
        }}
      >
        Continue
      </MNButton>
    </div>
  );
};

export default ReimbursementHome;
