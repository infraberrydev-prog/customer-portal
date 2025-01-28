import { createWithEqualityFn } from "zustand/traditional";
import { iFilterForm } from "../../../../components/Table/MNDataTableFilter/MNDataTableFilter";


export interface State {
	selectedFilters: null | iFilterForm;
	setSelectedFilters: (selectedFilters: iFilterForm | null) => void;
	
	selectedSort: null | string;
	setSelectedSort: (selectedSort: string | null) => void;
}

export const useMemberManagementStore = createWithEqualityFn<State>((set) => ({
	selectedFilters: null,
	setSelectedFilters: (selectedFilters) => set({ selectedFilters }),

	selectedSort: null,
	setSelectedSort: (selectedSort) => set({ selectedSort }),
	
}));
