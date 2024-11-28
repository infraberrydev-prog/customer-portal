import { createWithEqualityFn } from "zustand/traditional";
import { RENDER_PAGE } from "./config";

export interface State {
  renderPage: number;
  setRenderPage: (renderPage: number) => void;

  emailAddress: string;
  setEmailAddress: (emailAddress: string) => void;

  changeToken: string | null;
  setChangeToken: (changeToken: string | null) => void;

  isValidRequest: boolean;
  setIsValidRequest: (isValidRequest: boolean) => void;

  resetPageStore: () => void;
}

export const useResetPwdStore = createWithEqualityFn<State>((set) => ({
  renderPage: RENDER_PAGE.verification,
  setRenderPage: (renderPage: number) => set({ renderPage }),

  emailAddress: "",
  setEmailAddress: (emailAddress: string) => set({ emailAddress }),

  changeToken: null,
  setChangeToken: (changeToken: string | null) => set({ changeToken }),

  isValidRequest: false,
  setIsValidRequest: (isValidRequest: boolean) => set({ isValidRequest }),

  resetPageStore: () =>
    set({
      renderPage: RENDER_PAGE.verification,
      emailAddress: "",
      changeToken: null,
      isValidRequest: false,
    }),
}));
