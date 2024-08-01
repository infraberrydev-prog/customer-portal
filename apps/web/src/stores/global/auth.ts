import { persist } from "zustand/middleware";
import { createWithEqualityFn } from "zustand/traditional";

export interface State {
  authUser: null;
  setAuthUser: (authUser: null) => void;
}

export const useAuthStore = createWithEqualityFn<
  State,
  [["zustand/persist", State]]
>(
  persist(
    (set) => ({
      authUser: null,
      setAuthUser: (authUser: null) => set({ authUser }),
    }),
    {
      name: "authUser", // name of the item in the storage (must be unique)
      // storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
    }
  )
);
