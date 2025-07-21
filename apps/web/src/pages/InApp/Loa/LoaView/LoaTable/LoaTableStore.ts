import { createWithEqualityFn } from "zustand/traditional";
import { iFilterForm } from "../../../../../components/Table/MNDataTableFilter/MNDataTableFilter";

export interface State {
  selectedFilters: null | iFilterForm;
  setSelectedFilters: (selectedFilters: iFilterForm | null) => void;

  selectedSort: null | string;
  setSelectedSort: (selectedSort: string | null) => void;

  requestedForId: string;
  setRequestedForId: (requestedForId: string) => void;
}

export const useLoaTableStore = createWithEqualityFn<State>((set) => ({
  selectedFilters: null,
  setSelectedFilters: (selectedFilters) => set({ selectedFilters }),

  selectedSort: null,
  setSelectedSort: (selectedSort) => set({ selectedSort }),

  requestedForId: "",
  setRequestedForId: (requestedForId: string) => set({ requestedForId }),
}));
