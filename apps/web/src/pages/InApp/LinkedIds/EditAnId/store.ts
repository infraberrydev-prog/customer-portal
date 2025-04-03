import { iMemberLinkedId } from "types/User/users";
import { persist } from "zustand/middleware";
import { createWithEqualityFn } from "zustand/traditional";

export interface State {
  linkedIDChangeOnProgress: boolean;
  setLinkedIDChangeOnProgress: (linkedIDChangeOnProgress: boolean) => void;

  memberEditIdDetails: null | iMemberLinkedId;
  setMemberEditIdDetails: (memberEditIdDetails: null | iMemberLinkedId) => void;
  resetMemberEditIdDetails: () => void;
}

export const useMemberEditIdStore = createWithEqualityFn<
  State,
  [["zustand/persist", State]]
>(
  persist(
    (set) => ({
      memberEditIdDetails: null,
      setMemberEditIdDetails: (memberEditIdDetails) =>
        set({ memberEditIdDetails }),

      linkedIDChangeOnProgress: false,
      setLinkedIDChangeOnProgress: (linkedIDChangeOnProgress) =>
        set({ linkedIDChangeOnProgress }),

      resetMemberEditIdDetails: () =>
        set({
          memberEditIdDetails: null,
        }),
    }),
    {
      name: "selectEditId",
    }
  )
);
