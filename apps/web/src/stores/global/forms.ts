import { createWithEqualityFn } from "zustand/traditional";

export interface State {
  formLoading: boolean;
  setFormLoading: (value: boolean) => void;
}

export const useFormsStore = createWithEqualityFn<State>((set) => ({
  formLoading: false,
  setFormLoading: (formLoading) => set({ formLoading }),
}));
