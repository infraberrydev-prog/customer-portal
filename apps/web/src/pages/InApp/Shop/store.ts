import { createWithEqualityFn } from "zustand/traditional";
import { RENDER_PAGE } from "./config";
import { Catalog, ProductList } from "types/Shop/catalog";

export interface State {
  renderPage: number;
  setRenderPage: (renderPage: number) => void;

  productCatalog: ProductList[];
  setProductCatalog: (productCatalog: ProductList[]) => void;

  defaultCatalog: Catalog;
  setDefaultCatalog: (defaultCatalog: Catalog) => void;

  selectedProduct: ProductList;
  setSelectedProduct: (selectedProduct: ProductList) => void;

  hasUnlockedBrands: boolean;
  setHasUnlockedBrands: (value: boolean) => void;
}

export const useReferralsStore = createWithEqualityFn<State>((set) => ({
  renderPage: RENDER_PAGE.catalog,
  setRenderPage: (renderPage: number) => set({ renderPage }),

  productCatalog: [] as ProductList[],
  setProductCatalog: (productCatalog: ProductList[]) => set({ productCatalog }),

  defaultCatalog: {} as Catalog,
  setDefaultCatalog: (defaultCatalog: Catalog) => set({ defaultCatalog }),

  selectedProduct: {} as ProductList,
  setSelectedProduct: (selectedProduct: ProductList) =>
    set({ selectedProduct }),

  hasUnlockedBrands: false,
  setHasUnlockedBrands: (value) => set({ hasUnlockedBrands: value }),
}));
