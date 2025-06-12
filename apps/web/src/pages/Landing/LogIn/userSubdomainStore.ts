import { createWithEqualityFn } from "zustand/traditional";

export interface State {
  isAia: boolean;
  setIsAia: (isAia: boolean) => void;
  isBpi: boolean;
  setIsBpi: (isBpi: boolean) => void;
  isOona: boolean;
  setIsOona: (isOona: boolean) => void;
  isSunlife: boolean;
  setIsSunlife: (isSunlife: boolean) => void;
}

export const useSubdomainStore = createWithEqualityFn<State>((set) => ({
  isAia: false,
  setIsAia: (isAia: boolean) => set({ isAia }),
  isBpi: false,
  setIsBpi: (isBpi: boolean) => set({ isBpi }),
  isOona: false,
  setIsOona: (isOona: boolean) => set({ isOona }),
  isSunlife: false,
  setIsSunlife: (isSunlife: boolean) => set({ isSunlife }),
}));
