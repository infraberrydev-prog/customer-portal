import { MutableRefObject } from "react";
import { createWithEqualityFn } from "zustand/traditional";

export interface State {
  landingPageDivRef: MutableRefObject<HTMLIonContentElement | null> | null;
  setLandingPageDivRef: (
    landingPageDivRef: MutableRefObject<HTMLIonContentElement | null>
  ) => void;

  handleDropdownClose: () => void;
  setDropdownClose: (handleDropdownClose: () => void) => void;

  contentRef: React.MutableRefObject<HTMLIonContentElement | null> | null;
  setContentRef: (
    contentRef: React.MutableRefObject<HTMLIonContentElement | null> | null
  ) => void;
}

export const usePageStore = createWithEqualityFn<State>((set) => ({
  landingPageDivRef: null,
  setLandingPageDivRef: (
    landingPageDivRef: MutableRefObject<HTMLIonContentElement | null>
  ) => set({ landingPageDivRef }),

  contentRef: null,
  setContentRef: (
    contentRef: MutableRefObject<HTMLIonContentElement | null> | null
  ) => set({ contentRef }),

  handleDropdownClose: () => {}, // work around - swiper js, cancel the html events
  setDropdownClose: (
    handleDropdownClose: () => void // work around - swiper js, cancel the html events
  ) => set({ handleDropdownClose }),
}));
