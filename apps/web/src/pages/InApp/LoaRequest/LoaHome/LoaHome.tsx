import { IonLabel } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import "./LoaHome.scss";
import { useState } from "react";
import { useMNProgressStepperStore } from "components/MNProgressStepper/useMNProgressStepperStore";
import { useBreakpoint } from "utils/global";

export interface Person {
  name: string;
  type: string;
}

export const Person: Person[] = [
  {
    name: "Irapohl Cruz",
    type: "Principal",
  },
  {
    name: "Kier Clarianes",
    type: "Dependent",
  },
  {
    name: "Ruel Reyes",
    type: "Dependent (Minor)",
  },
];

const LoaHome = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { setCurrentStep, setTotalSteps } = useMNProgressStepperStore();
  const breakpoint = useBreakpoint();

  return (
    <div className={`mm-loa-home mn-flex column gap-24 ${breakpoint}`}>
      <div className="mn-flex column gap-8">
        <IonLabel className="custom-form-name mn-font-lg bold">
          LOA Request
        </IonLabel>
        <IonLabel className="mn-text type">
          Who is this LOA Consultation for?
        </IonLabel>
      </div>

      <div className="mn-flex gap-16 column">
        {Person.map((person, index) => (
          <MNButton
            key={index}
            className={`mm-loa-home-button ${
              selectedIndex === index ? "selected" : ""
            }`}
            fill="outline"
            onClick={() => setSelectedIndex(index)}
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
        disabled={selectedIndex === null}
        onClick={() => {
          setCurrentStep(1);
          setTotalSteps(4);
        }}
      >
        Continue
      </MNButton>
    </div>
  );
};

export default LoaHome;
