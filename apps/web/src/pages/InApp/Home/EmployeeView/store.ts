import { createWithEqualityFn } from "zustand/traditional";
import { iMemberAccountDetailsResponse } from "services/memberManagement";

export interface State {
  memberAccountDetails: null | iMemberAccountDetailsResponse;
  setMemberAccountDetails: (memberAccountDetails: null | iMemberAccountDetailsResponse) => void;
}

export const useMemberAccountDetailsStore = createWithEqualityFn<State>((set) => ({
  memberAccountDetails: null,
  setMemberAccountDetails: (memberAccountDetails) => set({ memberAccountDetails }),
}));
