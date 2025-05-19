import "./MNStepper.scss";
import { IonIcon } from "@ionic/react";
import { checkmarkOutline } from "ionicons/icons";
import { useMNStepperStore } from "./useMNStepperStore";
import { useBreakpoint } from "utils/global";

interface StepperProps {
  stepHeader: Record<string, string>;
  enableStepClick?: (stepIndex: number) => void;
}

const MNStepper: React.FC<StepperProps> = ({ stepHeader, enableStepClick }) => {
  const { currentSteps, setCurrentSteps } = useMNStepperStore();
  const breakpoint = useBreakpoint();
  const stepKey = Object.keys(stepHeader) as (keyof typeof stepHeader)[];

  return (
    <div className={`mn-stepper ${breakpoint}`}>
      <div className="mn-stepper-component">
        {stepKey.map((stepContent, stepIndex) => {
          const isActive = stepIndex === currentSteps;
          const isCompleted = stepIndex < currentSteps;

          return (
            <div key={stepHeader[stepContent]} className="mn-stepper-container">
              <div className="mn-stepper-progress-bar">
                <div className={`circle-container ${isActive ? "active" : ""}`}>
                  <div
                    className={`circle ${isActive ? "active" : ""} ${
                      isCompleted ? "completed" : ""
                    }`}
                    {...(enableStepClick && {
                      onClick: () => setCurrentSteps(stepIndex),
                    })}
                  >
                    {isActive && <div className="active-overlay-circle"></div>}
                    {isCompleted ? (
                      <IonIcon
                        icon={checkmarkOutline}
                        className="circle-complete"
                        size="small"
                      />
                    ) : (
                      <div
                        className={`inner-circle ${isActive ? "active" : ""}`}
                      ></div>
                    )}
                  </div>
                </div>

                <div className={`line-container ${isActive ? "active" : ""}`}>
                  {stepIndex < stepKey.length - 1 && (
                    <div
                      className={`line ${isCompleted ? "active" : ""}`}
                    ></div>
                  )}
                </div>
              </div>

              <div className="mn-stepper-label">
                <div className="mn-stepper-label-contents">
                  <div className="mn-stepper-label-contents-title">
                    {" "}
                    Step {stepIndex + 1}{" "}
                  </div>
                  { breakpoint != "mobile" ? 
                    <div className="mn-stepper-label-contents-description">
                      {" "}
                      {stepHeader[stepContent]}{" "}
                    </div>
                    : <></>
                  }
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MNStepper;
