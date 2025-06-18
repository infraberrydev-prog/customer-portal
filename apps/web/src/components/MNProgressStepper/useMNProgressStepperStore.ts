import { createWithEqualityFn } from "zustand/traditional";

export interface StepperState {
  totalSteps: number;
  setTotalSteps: (steps: number) => void;
  currentStep: number;
  setCurrentStep: (currentSteps: number) => void;
  displayTotalSteps: number;
  setDisplayTotalSteps: (steps: number) => void;
  displayCurrentStep: number;
  setDisplayCurrentStep: (currentSteps: number) => void;
}

export const useMNProgressStepperStore = createWithEqualityFn<StepperState>(
  (set) => ({
    totalSteps: 0,
    setTotalSteps: (totalSteps: number) => set({ totalSteps }),
    currentStep: 0,
    setCurrentStep: (currentStep: number) => set({ currentStep }),
    displayTotalSteps: 0,
    setDisplayTotalSteps: (displayTotalSteps: number) => set({ displayTotalSteps }),
    displayCurrentStep: 0,
    setDisplayCurrentStep: (displayCurrentStep: number) => set({ displayCurrentStep }),
  })
);
