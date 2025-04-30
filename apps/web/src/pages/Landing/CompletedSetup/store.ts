import { createWithEqualityFn } from "zustand/traditional";

import { MemberProfileDisplay } from "../../../types/User/users";

export interface State {
  completedMemberProfileDetails: null | MemberProfileDisplay;
  setCompletedMemberProfileDetails: (
    completedMemberProfileDetails: null | MemberProfileDisplay
  ) => void;
}

export const useCompletedSetupStore = createWithEqualityFn<State>((set) => ({
  completedMemberProfileDetails: null,
  setCompletedMemberProfileDetails: (
    completedMemberProfileDetails: null | MemberProfileDisplay
  ) => set({ completedMemberProfileDetails }),
}));
