import { createWithEqualityFn } from "zustand/traditional";

type Store = {
  hasCoverages: boolean | null;
  setHasCoverages: (data: boolean | null) => void;
  clearMemberCoverages: () => void;
};

export const useMemberCoverageStore = createWithEqualityFn<Store>((set) => ({
  hasCoverages: null,
  setHasCoverages: (data) => set({ hasCoverages: data }),
  clearMemberCoverages: () => set({ hasCoverages: null }),
}));
