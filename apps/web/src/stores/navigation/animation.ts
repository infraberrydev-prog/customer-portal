import { createWithEqualityFn } from "zustand/traditional";

export interface State {
  prevUrl: string | null | number;
  setPrevUrl: (prevUrl: string | null | number) => void;
}

export const useRouteAnimationStore = createWithEqualityFn<State>((set) => ({
  prevUrl: null,
  setPrevUrl: (prevUrl: string | null | number) => set({ prevUrl }),
}));
