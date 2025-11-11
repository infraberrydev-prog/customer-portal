import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Catalog, ProductList } from "types/Shop/catalog";

export interface BrandState {
  selectedProductList: ProductList[];
  setSelectedProductList: (selectedProductList: ProductList[]) => void;

  selectedBrand: Catalog;
  setSelectedBrand: (selectedBrand: Catalog) => void;

  relatedProducts: ProductList[];
  setRelatedProducts: (relatedProducts: ProductList[]) => void;

  hasCode: boolean;
  setHasCode: (hasCode: boolean) => void;
  
  isUnlocked: boolean;
  setIsUnlocked: (setIsUnlocked: boolean) => void;

  cleanUpBrandStore: () => void;
  cleanUpProductList: () => void;
}

export const useSelectedBrandStore = create<BrandState>()(
  persist(
    (set) => ({
        selectedProductList: [] as ProductList[],
        setSelectedProductList: (selectedProductList: ProductList[]) => set({ selectedProductList }),
        selectedBrand: {} as Catalog,
        setSelectedBrand: (selectedBrand: Catalog) => set({ selectedBrand }),
        relatedProducts: [] as ProductList[],
        setRelatedProducts: (relatedProducts: ProductList[]) => set({ relatedProducts }),
        hasCode: false,
        setHasCode: (hasCode: boolean) => set({ hasCode }),
        isUnlocked: false,
        setIsUnlocked: (isUnlocked: boolean) => set({ isUnlocked }),
        cleanUpBrandStore: () => 
          set({
            selectedBrand: {} as Catalog,
            relatedProducts: [] as ProductList[],
            hasCode: false,
            isUnlocked: false,
          }),
        cleanUpProductList: () => 
          set({ 
            selectedProductList: [] as ProductList[],
          }),
    }),
    {
      name: "selected-brand-store", // name of the item in the storage (must be unique)
      // storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
    }
  )
);
