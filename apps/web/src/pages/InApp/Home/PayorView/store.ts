import { createWithEqualityFn } from "zustand/traditional";
import { iLinkedIdListResponse } from "services/memberManagement";

export interface State {
  linkedIds: iLinkedIdListResponse[];
  setLinkedIds: (linkedIds: iLinkedIdListResponse[]) => void;
}

export const useLinkedIdStore = createWithEqualityFn<State>(
  (set) => ({
    linkedIds: [],
    setLinkedIds: (linkedIds: iLinkedIdListResponse[]) => set({ linkedIds }),
  })
);