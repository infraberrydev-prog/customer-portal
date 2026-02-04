import { createWithEqualityFn } from "zustand/traditional";
import { RENDER_PAGE } from "./config";

export interface State {
  unlockedProduct: boolean;
  setUnlockedProduct: (unlockedProduct: boolean) => void;

  renderPage: number;
  setRenderPage: (renderPage: number) => void;
}

export const usePurhcasesStore = createWithEqualityFn<State>((set) => ({
  unlockedProduct: false,
  setUnlockedProduct: (unlockedProduct: boolean) => set({ unlockedProduct }),

  renderPage: RENDER_PAGE.active,
  setRenderPage: (renderPage: number) => set({ renderPage }),
}));
