import { createWithEqualityFn } from "zustand/traditional";

export interface State {
  isMNLoading: boolean;
  setIsMNLoading: (isMNLoading: boolean) => void;

  mnLoadMsg: string | null;
  setMNLoadMsg: (mnLoadMsg: string | null) => void;
}

export const useMNLoaderStore = createWithEqualityFn<State>((set) => ({
  isMNLoading: false,
  setIsMNLoading: (isMNLoading: boolean) => set({ isMNLoading }),

  mnLoadMsg: null,
  setMNLoadMsg: (mnLoadMsg: string | null) => set({ mnLoadMsg }),
}));
