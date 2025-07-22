import { createWithEqualityFn } from "zustand/traditional";

export interface State {
  hasLOACoverages: boolean | null;
  setHasLOACoverages: (data: boolean | null) => void;

  clearMemberCoverages: () => void;
}

export const useMemberCoverageStore = createWithEqualityFn<State>((set) => ({
  hasLOACoverages: null,
  setHasLOACoverages: (data) => set({ hasLOACoverages: data }),

  clearMemberCoverages: () => set({ hasLOACoverages: null }),
}));
