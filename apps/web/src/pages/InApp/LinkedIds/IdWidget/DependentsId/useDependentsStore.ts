import { MemberDataForm } from "pages/InApp/Home/EmployeeView/MemberCard/provider";
import { iMultiplePolicyDataDependent } from "types/User/users";
import { create } from "zustand";
import { persist } from "zustand/middleware";
// adjust the path

interface MemberDependentsState {
  dependents: iMultiplePolicyDataDependent | null;
  setDependents: (data: iMultiplePolicyDataDependent | null) => void;
  dependentMemberCardDetails: MemberDataForm[] | null;
  setDependentMemberCardDetails: (data: MemberDataForm[] | null) => void;
  clearDependents: () => void;
}

export const useMemberDependentsStore = create<MemberDependentsState>()(
  persist(
    (set) => ({
      dependents: null,
      setDependents: (data) => set({ dependents: data }),
      dependentMemberCardDetails: null,
      setDependentMemberCardDetails: (data) => set({ dependentMemberCardDetails: data }),
      clearDependents: () => set({ dependents: null }),
    }),
    {
      name: "member-dependents-store", // localStorage key
    }
  )
);
