import { createWithEqualityFn } from "zustand/traditional";
import { RENDER_PAGE } from "./config";

export interface State {
  renderPage: number;
  setRenderPage: (renderPage: number) => void;
}

export const useReferralsStore = createWithEqualityFn<State>((set) => ({
  renderPage: RENDER_PAGE.catalog,
  setRenderPage: (renderPage: number) => set({ renderPage }),
}));
