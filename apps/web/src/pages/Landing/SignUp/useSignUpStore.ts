import { createWithEqualityFn } from "zustand/traditional";
import { RENDER_PAGE } from "./config";
import { iSignUpForm } from "./SignUpForm/SignUpForm";
import { iKPPForm } from "./KPPForm/KPPForm";
import { AuthUser, ViewKppInformation } from "../../../types/User/users";

export interface State {
  renderPage: number;
  setRenderPage: (renderPage: number) => void;

  signUpFormValues: iSignUpForm | null;
  setSignUpFormValues: (signUpFormValues: iSignUpForm | null) => void;
  resetSignUp: () => void;

  kppFormValues: iKPPForm | null;
  setKppFormValues: (kppFormValues: iKPPForm | null) => void;

  successUser: null | AuthUser;
  setSuccessUser: (successUser: null | AuthUser) => void;

  successKonsulta: null | ViewKppInformation;
  setSuccessKonsulta: (successKonsulta: null | ViewKppInformation) => void;

  isSuccess: boolean;
  setSuccessSignUp: (isSuccess: boolean) => void;
}

export const useSignUpStore = createWithEqualityFn<State>((set) => ({
  renderPage: RENDER_PAGE.signUp,
  setRenderPage: (renderPage: number) => set({ renderPage }),

  successUser: null,
  setSuccessUser: (successUser) => set({ successUser }),

  successKonsulta: null,
  setSuccessKonsulta: (successKonsulta: null | ViewKppInformation) =>
    set({ successKonsulta }),

  signUpFormValues: null,
  setSignUpFormValues: (signUpFormValues: iSignUpForm | null) =>
    set({ signUpFormValues }),

  kppFormValues: null,
  setKppFormValues: (kppFormValues: iKPPForm | null) => set({ kppFormValues }),

  isSuccess: false,
  setSuccessSignUp: (isSuccess: boolean) => set({ isSuccess }),

  resetSignUp: () => {
    set({
      isSuccess: false,
      renderPage: RENDER_PAGE.signUp,
      signUpFormValues: null,
      kppFormValues: null,
    });
  },
}));
