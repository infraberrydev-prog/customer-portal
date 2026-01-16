
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { StackCards } from "./provider";

export interface MemberCardState {
  idCards: StackCards;
  setIdCards: (partial: Partial<StackCards>) => void;
  cleanUpIdCards: () => void;
}

export const useMemberCardStore = create<MemberCardState>()(
  persist(
    (set) => ({
      idCards: {} as StackCards,
      setIdCards: (partial) =>
        set((state) => ({
          idCards: {
            ...state.idCards,
            ...partial,
          },
        })),
      cleanUpIdCards: () => {
        set({
          idCards: {} as StackCards,
        })
      }
    }),
    { // member cards of the logged in user --> display for "Verified IDs"
      name: "member-card-store", // name of the item in the storage (must be unique)
      // storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
    }
  )
);
