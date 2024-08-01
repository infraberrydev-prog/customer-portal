import { MutableRefObject } from "react";
import { createWithEqualityFn } from "zustand/traditional";

export interface State {
  landingPageDivRef: MutableRefObject<HTMLIonContentElement | null> | null;
  setLandingPageDivRef: (
    landingPageDivRef: MutableRefObject<HTMLIonContentElement | null>
  ) => void;

  handleDropdownClose: () => void;
  setDropdownClose: (handleDropdownClose: () => void) => void;
}

export const usePageStore = createWithEqualityFn<State>((set) => ({
  landingPageDivRef: null,
  setLandingPageDivRef: (
    landingPageDivRef: MutableRefObject<HTMLIonContentElement | null>
  ) => set({ landingPageDivRef }),

  handleDropdownClose: () => {}, // work around - swiper js, cancel the html events
  setDropdownClose: (
    handleDropdownClose: () => void // work around - swiper js, cancel the html events
  ) => set({ handleDropdownClose }),
}));
