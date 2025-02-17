import { createWithEqualityFn } from "zustand/traditional";

interface iMemberProps {
  status: string;
  memberType: "lgu" | "employee";
}

export interface State {
  memberDetails: null | iMemberProps;
  setMemberDetails: (memberDetails: null | iMemberProps) => void;
}

export const useProfileStore = createWithEqualityFn<State>((set) => ({
  memberDetails: null,
  setMemberDetails: (memberDetails) => set({ memberDetails }),
}));
