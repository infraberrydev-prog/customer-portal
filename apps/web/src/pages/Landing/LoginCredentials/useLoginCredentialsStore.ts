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

export const mapLoginCredentialsDataToApiFormat = (data: iLogInCredentialsForm) => ({
  first_name: data.firstName,
  last_name: data.lastName,
  gender: typeof data.gender === "string" ? data.gender : data.gender.value, 
  birth_year: data.yearOfBirth.toString(),
  mother_maiden_first_name: data.mothersMaidenFirstName,
  mother_maiden_last_name: data.mothersMaidenLastName,
});