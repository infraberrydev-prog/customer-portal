import { MemberDataForm } from "pages/InApp/Home/EmployeeView/MemberCard/provider";
import { create } from "zustand";
import { persist } from "zustand/middleware";
// adjust the path
interface MemberDependentsState {
  dependentMemberCardDetails: MemberDataForm[] | null;
  setDependentMemberCardDetails: (data: MemberDataForm[] | null) => void;
}

export const useMemberDependentsStore = create<MemberDependentsState>()(
  persist(
    (set) => ({
      dependentMemberCardDetails: null,
      setDependentMemberCardDetails: (data) => set({ dependentMemberCardDetails: data }),
    }),
    {
      name: "member-dependents-store", // localStorage key
    }
  )
);
