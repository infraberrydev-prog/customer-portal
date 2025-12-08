import { OtherCards } from "pages/InApp/Home/EmployeeView/provider";
import { persist } from "zustand/middleware";
import { createWithEqualityFn } from "zustand/traditional";

export interface State {
  linkedIDChangeOnProgress: boolean;
  setLinkedIDChangeOnProgress: (linkedIDChangeOnProgress: boolean) => void;

  memberEditIdDetails: OtherCards;
  setMemberEditIdDetails: (memberEditIdDetails: OtherCards) => void;
  resetMemberEditIdDetails: () => void;
}

export const useMemberEditIdStore = createWithEqualityFn<
  State,
  [["zustand/persist", State]]
>(
  persist(
    (set) => ({
      memberEditIdDetails: {} as OtherCards,
      setMemberEditIdDetails: (memberEditIdDetails) =>
        set({ memberEditIdDetails }),

      linkedIDChangeOnProgress: false,
      setLinkedIDChangeOnProgress: (linkedIDChangeOnProgress) =>
        set({ linkedIDChangeOnProgress }),

      resetMemberEditIdDetails: () =>
        set({
          memberEditIdDetails: {} as OtherCards,
        }),
    }),
    {
      name: "selectEditId",
    }
  )
);
