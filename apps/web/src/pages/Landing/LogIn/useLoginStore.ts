import { createWithEqualityFn } from "zustand/traditional";
import { RENDER_PAGE } from "./config";

export interface State {
  renderPage: number;
  setRenderPage: (renderPage: number) => void;

  emailAddress: string;
  emailAddressDisplay: string;
  password: string;
  setEmailAddress: (emailAddress: string) => void;
  setEmailAddressDisplay: (emailAddressDisplay: string) => void;
  setPassword: (password: string) => void;
  resetLoginStore: () => void;

  notVerified: boolean;
  setNotVerified: (notVerified: boolean) => void;
}

export const useLoginStore = createWithEqualityFn<State>((set) => ({
  renderPage: RENDER_PAGE.login,
  setRenderPage: (renderPage: number) => set({ renderPage }),

  emailAddress: "",
  emailAddressDisplay: "",
  password: "",
  setEmailAddress: (emailAddress: string) => set({ emailAddress }),
  setEmailAddressDisplay: (emailAddressDisplay: string) => set({ emailAddressDisplay }),
  setPassword: (password: string) => set({ password }),
  resetLoginStore: () => set({
    emailAddress: "",
    emailAddressDisplay: "",
    password: "",
  }),

  notVerified: false,
  setNotVerified: (notVerified: boolean) => set({ notVerified }),
}));
