import { createWithEqualityFn } from "zustand/traditional";

export interface State {
  hasCoverages: boolean | null;
  setHasCoverages: (data: boolean | null) => void;
  clearMemberCoverages: () => void;
}

export const useMemberCoverageStore = createWithEqualityFn<State>((set) => ({
  hasCoverages: null,
  setHasCoverages: (data) => set({ hasCoverages: data }),
  clearMemberCoverages: () => set({ hasCoverages: null }),
}));
