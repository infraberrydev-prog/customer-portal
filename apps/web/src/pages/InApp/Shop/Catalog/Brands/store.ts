import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Catalog } from "types/Shop/catalog";

export interface BrandState {
  selectedBrand: Catalog;
  setSelectedBrand: (selectedBrand: Catalog) => void;

  hasCode: boolean;
  setHasCode: (hasCode: boolean) => void;
  
  isUnlocked: boolean;
  setIsUnlocked: (setIsUnlocked: boolean) => void;

  cleanUpBrandStore: () => void;
}

export const useSelectedBrandStore = create<BrandState>()(
  persist(
    (set) => ({
        selectedBrand: {} as Catalog,
        setSelectedBrand: (selectedBrand: Catalog) => set({ selectedBrand }),
        hasCode: false,
        setHasCode: (hasCode: boolean) => set({ hasCode }),
        isUnlocked: false,
        setIsUnlocked: (isUnlocked: boolean) => set({ isUnlocked }),
        cleanUpBrandStore: () => 
          set({ 
            selectedBrand: {} as Catalog,
            hasCode: false,
            isUnlocked: false,
          }),
    }),
    {
      name: "selected-brand-store", // name of the item in the storage (must be unique)
      // storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
    }
  )
);
