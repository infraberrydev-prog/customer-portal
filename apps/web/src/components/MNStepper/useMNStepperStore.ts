import { createWithEqualityFn } from "zustand/traditional";

export interface StepperState {
  steps: number;
  setSteps: (steps: number) => void;
  currentSteps: number;
  setCurrentSteps: (currentSteps: number) => void;
}

export const useMNStepperStore = createWithEqualityFn<StepperState>((set) => ({
  steps: 5,
  setSteps: (steps: number) => set({ steps }),
  currentSteps: 0,
  setCurrentSteps: (currentSteps: number) => set({ currentSteps }),
}));
