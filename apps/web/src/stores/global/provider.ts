import { createWithEqualityFn } from "zustand/traditional";
import { Provider } from "../../types/Global/provider";

export interface State {
  hospitalProviders: Provider[] | null;
  setHospitalProviders: (hospitalProviders: Provider[] | null) => void;

  searchProvider: string | null;
  setSearchProvider: (searchProvider: string | null) => void;

  loadingProviders: boolean;
  setLoadingProviders: (loadingProviders: boolean) => void;
}

export const useHospitalPackageStore = createWithEqualityFn<State>((set) => ({
  hospitalProviders: null,
  setHospitalProviders: (hospitalProviders: Provider[] | null) =>
    set({ hospitalProviders }),

  searchProvider: null,
  setSearchProvider: (searchProvider: string | null) => set({ searchProvider }),

  loadingProviders: false,
  setLoadingProviders: (loadingProviders: boolean) => set({ loadingProviders }),
}));
