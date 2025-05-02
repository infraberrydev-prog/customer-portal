import { createWithEqualityFn } from "zustand/traditional";
import { RENDER_PAGE } from "./config";
import { MemberProfileDisplay } from "../../../types/User/users";
import { persist } from "zustand/middleware";

export interface State {
  renderPage: number;
  setRenderPage: (renderPage: number) => void;

  initialProfileDetails: null | MemberProfileDisplay;
  setInitialProfileDetails: (
    initialProfileDetails: null | MemberProfileDisplay
  ) => void;

  resetConfirmDetails: () => void;
  clearInitialDetails: () => void;
}

export const useVerifyProfileStore = createWithEqualityFn<
  State,
  [["zustand/persist", State]]
>(
  persist(
    (set) => ({
      renderPage: RENDER_PAGE.verify,
      setRenderPage: (renderPage: number) => set({ renderPage }),

      initialProfileDetails: null,
      setInitialProfileDetails: (
        initialProfileDetails: null | MemberProfileDisplay
      ) => set({ initialProfileDetails }),

      resetConfirmDetails: () => set({ renderPage: RENDER_PAGE.verify }),
      clearInitialDetails: () => set({ initialProfileDetails: null }),
    }),
    {
      name: "confirmedIdentity", // name of the item in the storage (must be unique)
    }
  )
);
