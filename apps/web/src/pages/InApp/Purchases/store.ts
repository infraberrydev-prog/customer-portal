import { createWithEqualityFn } from "zustand/traditional";
import { RENDER_PAGE } from "./config";
import { ActivateProductData } from "types/Purchases/product-activation";

export interface State {
  unlockedProduct: boolean;
  setUnlockedProduct: (unlockedProduct: boolean) => void;

  renderPage: number;
  setRenderPage: (renderPage: number) => void;

  activatedProductDetails: ActivateProductData;
  setActivatedProductDetails: (activatedProductDetails: ActivateProductData) => void;
}

export const usePurchasesStore = createWithEqualityFn<State>((set) => ({
  unlockedProduct: false,
  setUnlockedProduct: (unlockedProduct: boolean) => set({ unlockedProduct }),

  renderPage: RENDER_PAGE.active,
  setRenderPage: (renderPage: number) => set({ renderPage }),

  activatedProductDetails: {} as ActivateProductData,
  setActivatedProductDetails: (activatedProductDetails: ActivateProductData) => set({ activatedProductDetails }),
}));
