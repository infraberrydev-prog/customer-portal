import { createWithEqualityFn } from "zustand/traditional";
import { RENDER_PAGE } from "./config";
import { BrandDetails } from "./Catalog/Products/ViewProductList/ViewProductList";
import { Catalog, ProductList } from "types/Shop/catalog";

export interface State {
  renderPage: number;
  setRenderPage: (renderPage: number) => void;

  updatedBrandsList: BrandDetails[];
  setUpdatedBrandsList: (updatedBrandsList: BrandDetails[]) => void;  // to remove

  brandCatalog: Catalog[];
  setBrandCatalog: (brandCatalog: Catalog[]) => void;

  selectedBrand: Catalog;
  setSelectedBrand: (selectedBrand: Catalog) => void;

  productCatalog: ProductList[];
  setProductCatalog: (productCatalog: ProductList[]) => void;

  selectedProduct: ProductList;
  setSelectedProduct: (selectedProduct: ProductList) => void;

  hasCode: boolean;
  setHasCode: (hasCode: boolean) => void; // TODO: temporary, needs BE integration

  isUnlocked: boolean;
  setIsUnlocked: (setIsUnlocked: boolean) => void; // TODO: temporary, needs BE integration

  hasUnlockedBrands: boolean;
  setHasUnlockedBrands: (value: boolean) => void;
}

export const useReferralsStore = createWithEqualityFn<State>((set) => ({
  renderPage: RENDER_PAGE.catalog,
  setRenderPage: (renderPage: number) => set({ renderPage }),

  updatedBrandsList: [] as BrandDetails[],
  setUpdatedBrandsList: (updatedBrandsList: BrandDetails[]) =>
    set({ updatedBrandsList }),

  brandCatalog: [] as Catalog[],
  setBrandCatalog: (brandCatalog: Catalog[]) => set({ brandCatalog }),

  selectedBrand: {} as Catalog,
  setSelectedBrand: (selectedBrand: Catalog) => set({ selectedBrand }),

  productCatalog: [] as ProductList[],
  setProductCatalog: (productCatalog: ProductList[]) => set({ productCatalog }),

  selectedProduct: {} as ProductList, 
  setSelectedProduct: (selectedProduct: ProductList) => set({ selectedProduct }),

  hasCode: false,
  setHasCode: (hasCode: boolean) => set({ hasCode }),

  isUnlocked: false,
  setIsUnlocked: (isUnlocked: boolean) => set({ isUnlocked }),

  hasUnlockedBrands: false,
  setHasUnlockedBrands: (value) => set({ hasUnlockedBrands: value }),
}));
