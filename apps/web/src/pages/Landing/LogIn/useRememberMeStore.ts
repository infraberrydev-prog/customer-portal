import { persist } from "zustand/middleware";
import { createWithEqualityFn } from "zustand/traditional";

interface iRememberMe {
  email: string;
  password: string;
}

export interface State {

  rememberMe: null | iRememberMe;
  setRememberMe: (rememberMe: null | iRememberMe) => void;

  cleanUpRememberMe: () => void;
}

export const useRememberMeStore = createWithEqualityFn<
  State,
  [["zustand/persist", State]]
>(
  persist(
    (set) => ({

      rememberMe: null,
      setRememberMe: (rememberMe: null | iRememberMe) =>
        set({ rememberMe }),

      cleanUpRememberMe: () =>
        set({
          rememberMe: null
        }),

    }),
    {
      name: "rememberMeState",
    }
  )
);
