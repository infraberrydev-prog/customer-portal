import { createWithEqualityFn } from "zustand/traditional";
import { RENDER_PAGE_IDS } from "./config";

export interface State {
  renderPage: number;
  setRenderPage: (renderPage: number) => void;
}

export const useIdWidgetStore = createWithEqualityFn<State>((set) => ({
  renderPage: RENDER_PAGE_IDS.verified,
  setRenderPage: (renderPage: number) => set({ renderPage }),
}));
