import { iMemberLinkedId } from "types/User/users";
import { createWithEqualityFn } from "zustand/traditional";

export interface State {
  memberEditIdDetails: null | iMemberLinkedId;
  setMemberEditIdDetails: (memberEditIdDetails: null | iMemberLinkedId) => void;
  resetMemberEditIdDetails: () => void;
}

export const useMemberEditIdStore = createWithEqualityFn<State>((set) => ({
  memberEditIdDetails: null,
  setMemberEditIdDetails: (memberEditIdDetails) => set({ memberEditIdDetails }),

  resetMemberEditIdDetails: () =>
    set({
      memberEditIdDetails: null,
    }),
}));
