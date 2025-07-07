import { createWithEqualityFn } from "zustand/traditional";
import { iMemberDetailsResponse } from "services/payors";

// TODO: Remove this once the get-digital-ids are integrated.
// ? This is a temporary solution to prevent conflict with the implementation of multiple policy

export interface State {
  listPrincipalDependent: iMemberDetailsResponse[] | null;
  setListPrincipalDependent: (
    listPrincipalDependent: iMemberDetailsResponse[] | null
  ) => void;
}

export const useListPrincipalDependentStore = createWithEqualityFn<State>(
  (set) => ({
    listPrincipalDependent: null,
    setListPrincipalDependent: (
      listPrincipalDependent: iMemberDetailsResponse[] | null
    ) => set({ listPrincipalDependent }),
  })
);
