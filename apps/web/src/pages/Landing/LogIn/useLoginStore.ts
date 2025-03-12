import { createWithEqualityFn } from "zustand/traditional";
import { RENDER_PAGE } from "./config";

export interface State {
  renderPage: number;
  setRenderPage: (renderPage: number) => void;

  emailAddress: string;
  maskedEmailAddress: string,
  emailAddressDisplay: string,
  password: string;
  setEmailAddress: (emailAddress: string) => void;
  setMaskedEmailAddress: (maskedEmailAddress: string) => void;
  setEmailAddressDisplay: (emailAddressDisplay: string) => void;
  setPassword: (password: string) => void;
}

export const useLoginStore = createWithEqualityFn<State>((set) => ({
  renderPage: RENDER_PAGE.login,
  setRenderPage: (renderPage: number) => set({ renderPage }),

  emailAddress: "",
  maskedEmailAddress: "",
  emailAddressDisplay: "",
  password: "",
  setEmailAddress: (emailAddress: string) => set({ emailAddress }),
  setMaskedEmailAddress: (maskedEmailAddress: string) => set({ maskedEmailAddress }),
  setEmailAddressDisplay: (emailAddressDisplay: string) => set({ emailAddressDisplay }),
  setPassword: (password: string) => set({ password }),
}));
