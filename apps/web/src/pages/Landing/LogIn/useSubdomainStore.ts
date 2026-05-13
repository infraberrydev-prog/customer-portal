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

  isManulife: boolean;
  setIsManulife: (isManulife: boolean) => void;

  isPcross: boolean;
  setIsPcross: (isPcross: boolean) => void;

  isMyHealth: boolean;
  setIsMyHealth: (isMyHealth: boolean) => void;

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

      isManulife: false,
      setIsManulife: (isManulife) => set({ isManulife }),

      isPcross: false,
      setIsPcross: (isPcross) => set({ isPcross }),

      isMyHealth: false,
      setIsMyHealth: (isMyHealth) => set({ isMyHealth }),

      cleanUpSubdomain: () =>
        set({
          isAia: false,
          isBpi: false,
          isOona: false,
          isSunlife: false,
          isManulife: false,
          isPcross: false,
          isMyHealth: false,
        }),
    }),
    {
      name: "subdomain-store", // storage key in localStorage
    }
  )
);
