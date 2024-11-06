import { createWithEqualityFn } from "zustand/traditional";
import { RENDER_PAGE } from "./config";

export interface State {
  renderPage: number;
  setRenderPage: (renderPage: number) => void;

  emailAddress: string;
  password: string;
  setEmailAddress: (emailAddress: string) => void;
  setPassword: (password: string) => void;
}

export const useSignUpStore = createWithEqualityFn<State>((set) => ({
  renderPage: RENDER_PAGE.login,
  setRenderPage: (renderPage: number) => set({ renderPage }),

  emailAddress: "",
  password: "",
  setEmailAddress: (emailAddress: string) => set({ emailAddress }),
  setPassword: (password: string) => set({ password }),
}));
