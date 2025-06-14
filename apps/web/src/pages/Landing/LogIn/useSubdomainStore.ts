import { createWithEqualityFn } from "zustand/traditional";
import { persist } from "zustand/middleware";

export interface State {
  isAia: boolean;
  setIsAia: (isAia: boolean) => void;

  isBpi: boolean;
  setIsBpi: (isBpi: boolean) => void;

  isOona: boolean;
  setIsOona: (isOona: boolean) => void;

  isSunlife: boolean;
  setIsSunlife: (isSunlife: boolean) => void;

  cleanUpSubdomain: () => void;
}

export const useSubdomainStore = createWithEqualityFn(
  persist<State>(
    (set) => ({
      isAia: false,
      setIsAia: (isAia) => set({ isAia }),

      isBpi: false,
      setIsBpi: (isBpi) => set({ isBpi }),

      isOona: false,
      setIsOona: (isOona) => set({ isOona }),

      isSunlife: false,
      setIsSunlife: (isSunlife) => set({ isSunlife }),

      cleanUpSubdomain: () =>
        set({
          isAia: false,
          isBpi: false,
          isOona: false,
          isSunlife: false,
        }),
    }),
    {
      name: "subdomain-store", // storage key in localStorage
    }
  )
);
