import { createWithEqualityFn } from "zustand/traditional";
import { iFilterForm } from "components/Table/MNDataTableFilter/MNDataTableFilter";
import { iAuditTrailDetailsTable } from "types/AuditTrail/audit";

export interface State {
	selectedFilters: null | iFilterForm;
	setSelectedFilters: (selectedFilters: iFilterForm | null) => void;
	
	selectedSort: null | string;
	setSelectedSort: (selectedSort: string | null) => void;

	auditTrailDetailsTable: iAuditTrailDetailsTable[] | null;
	setAuditTrailDetailsTable: (auditTrailDetailsTable: iAuditTrailDetailsTable[] | null) => void;
}

export const useAuditTrailStore = createWithEqualityFn<State>((set) => ({
	selectedFilters: null,
	setSelectedFilters: (selectedFilters) => set({ selectedFilters }),

	selectedSort: null,
	setSelectedSort: (selectedSort) => set({ selectedSort }),

	auditTrailDetailsTable: null,
	setAuditTrailDetailsTable: (auditTrailDetailsTable) => set({ auditTrailDetailsTable }),
}));

