import { createWithEqualityFn } from "zustand/traditional";
import { iLogInCredentialsForm } from "./LoginCredentialsForm/LoginCredentialsForm";

export interface State {
  loginCredentialsData: iLogInCredentialsForm | null;
  setLoginCredentialsData: (data: iLogInCredentialsForm) => void;
}

export const useLoginCredentialsStore = createWithEqualityFn<State>(
  (set) => ({
    loginCredentialsData: null,
    setLoginCredentialsData: (data: iLogInCredentialsForm) => set({ loginCredentialsData: data })
  })
);