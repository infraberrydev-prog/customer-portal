import { iMultiplePolicyDataDependent } from "types/User/users";
import { create } from "zustand";
import { persist } from "zustand/middleware";
// adjust the path

interface MemberDependentsState {
  dependents: iMultiplePolicyDataDependent | null;
  setDependents: (data: iMultiplePolicyDataDependent | null) => void;
  clearDependents: () => void;
}

export const useMemberDependentsStore = create<MemberDependentsState>()(
  persist(
    (set) => ({
      dependents: null,
      setDependents: (data) => set({ dependents: data }),
      clearDependents: () => set({ dependents: null }),
    }),
    {
      name: "member-dependents-store", // localStorage key
    }
  )
);
