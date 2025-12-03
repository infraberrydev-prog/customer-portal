
import { create } from "zustand";
import { persist } from "zustand/middleware";
// import { MemberDataForm } from "./MemberCard/provider";
import { StackCards } from "./provider";

export interface MemberCardState {
  // memberCardDetails: null | MemberDataForm[];
  // setMemberCardDetails: (memberCardDetails: null | MemberDataForm[]) => void;

  idCards: StackCards;
  setIdCards: (idCards: StackCards) => void;
}

export const useMemberCardStore = create<MemberCardState>()(
  persist(
    (set) => ({
      // memberCardDetails: null,
      // setMemberCardDetails: (data) => set({ memberCardDetails: data }),

      idCards: {} as StackCards,
      setIdCards: (data: StackCards) => set({ idCards: data }),
    }),
    { // member cards of the logged in user --> display for "Verified IDs"
      name: "member-card-store", // name of the item in the storage (must be unique)
      // storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
    }
  )
);
