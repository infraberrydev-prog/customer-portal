import { createWithEqualityFn } from "zustand/traditional";
import { RENDER_PAGE } from "../LogIn/config";

export interface State {
  renderPage: number;
  setRenderPage: (renderPage: number) => void;

  emailAddress: string;
  emailAddressDisplay: string,
  setEmailAddress: (emailAddress: string) => void;
  setEmailAddressDisplay: (emailAddressDisplay: string) => void;
}

export const useLoginCredentialsStore = createWithEqualityFn<State>((set) => ({
  renderPage: RENDER_PAGE.login,
  setRenderPage: (renderPage: number) => set({ renderPage }),

  emailAddress: "",
  emailAddressDisplay: "",
  setEmailAddress: (emailAddress: string) => set({ emailAddress }),
  setEmailAddressDisplay: (emailAddressDisplay: string) => set({ emailAddressDisplay }),
}));
