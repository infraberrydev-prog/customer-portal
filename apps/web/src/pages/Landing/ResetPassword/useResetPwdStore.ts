import { createWithEqualityFn } from "zustand/traditional";
import { RENDER_PAGE } from "./config";

export interface State {
  renderPage: number;
  setRenderPage: (renderPage: number) => void;

  emailAddress: string;
  setEmailAddress: (emailAddress: string) => void;
}

export const useResetPwdStore = createWithEqualityFn<State>((set) => ({
  renderPage: RENDER_PAGE.verification,
  setRenderPage: (renderPage: number) => set({ renderPage }),

  emailAddress: "",
  setEmailAddress: (emailAddress: string) => set({ emailAddress }),
}));
