import { createWithEqualityFn } from "zustand/traditional";
import { RENDER_PAGE } from "./config";
import { iSignUpForm } from "./SignUpForm/SignUpForm";

export interface State {
  renderPage: number;
  setRenderPage: (renderPage: number) => void;

  signUpFormValues: iSignUpForm | null;
  setSignUpFormValues: (signUpFormValues: iSignUpForm | null) => void;
}

export const useSignUpStore = createWithEqualityFn<State>((set) => ({
  renderPage: RENDER_PAGE.signUp,
  setRenderPage: (renderPage: number) => set({ renderPage }),

  signUpFormValues: null,
  setSignUpFormValues: (signUpFormValues: iSignUpForm | null) =>
    set({ signUpFormValues }),

  resetSignUp: () => {
    set({
      renderPage: RENDER_PAGE.signUp,
      signUpFormValues: null,
    });
  },
}));
