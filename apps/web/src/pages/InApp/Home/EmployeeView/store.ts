import { createWithEqualityFn } from "zustand/traditional";
import { iMemberAccountDetailsResponse } from "services/memberManagement";
import { persist } from "zustand/middleware";

export interface State {
  memberAccountDetails: null | iMemberAccountDetailsResponse;
  setMemberAccountDetails: (
    memberAccountDetails: null | iMemberAccountDetailsResponse
  ) => void;
}

export const useMemberAccountDetailsStore = createWithEqualityFn<
  State,
  [["zustand/persist", State]]
>(
  persist(
    (set) => ({
      memberAccountDetails: null,
      setMemberAccountDetails: (memberAccountDetails) =>
        set({ memberAccountDetails }),
    }),
    {
      name: "accountDetailsUser", // name of the item in the storage (must be unique)
      // storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
    }
  )
);
