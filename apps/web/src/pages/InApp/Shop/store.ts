import { createWithEqualityFn } from "zustand/traditional";
import { RENDER_PAGE } from "./config";
import { BrandDetails } from "./Catalog/Products/ViewProductList/ViewProductList";
import { /*Catalog,*/ ProductList } from "types/Shop/catalog";

export interface State {
  renderPage: number;
  setRenderPage: (renderPage: number) => void;

  updatedBrandsList: BrandDetails[];
  setUpdatedBrandsList: (updatedBrandsList: BrandDetails[]) => void;  // to remove on integration for Auth Rep ID

  productCatalog: ProductList[];
  setProductCatalog: (productCatalog: ProductList[]) => void;

  selectedProduct: ProductList;
  setSelectedProduct: (selectedProduct: ProductList) => void;

  hasUnlockedBrands: boolean;
  setHasUnlockedBrands: (value: boolean) => void;
}

export const useReferralsStore = createWithEqualityFn<State>((set) => ({
  renderPage: RENDER_PAGE.catalog,
  setRenderPage: (renderPage: number) => set({ renderPage }),

  updatedBrandsList: [] as BrandDetails[],
  setUpdatedBrandsList: (updatedBrandsList: BrandDetails[]) =>
    set({ updatedBrandsList }),

  productCatalog: [] as ProductList[],
  setProductCatalog: (productCatalog: ProductList[]) => set({ productCatalog }),

  selectedProduct: {} as ProductList, 
  setSelectedProduct: (selectedProduct: ProductList) => set({ selectedProduct }),

  hasUnlockedBrands: false,
  setHasUnlockedBrands: (value) => set({ hasUnlockedBrands: value }),
}));
