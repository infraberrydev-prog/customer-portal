import { createWithEqualityFn } from "zustand/traditional";
import { iFilterForm } from "../../../../../components/Table/MNDataTableFilter/MNDataTableFilter";


export interface State {
	selectedFilters: null | iFilterForm;
	setSelectedFilters: (selectedFilters: iFilterForm | null) => void;
	
}

export const useEncountersStore = createWithEqualityFn<State>((set) => ({
	selectedFilters: null,
	setSelectedFilters: (selectedFilters) => set({ selectedFilters }),
	
}));
