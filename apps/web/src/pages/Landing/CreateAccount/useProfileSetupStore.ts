import { createWithEqualityFn } from "zustand/traditional";
import { RENDER_PAGE } from "./config";
import { iProfileSetupForm } from "./CreateAccountSetup/ProfileSetup/form";

export interface State {
  renderPage: number;
  setRenderPage: (renderPage: number) => void;

  profileDetails: iProfileSetupForm;
  setProfileDetails: (profileDetails: iProfileSetupForm) => void;
}

export const useProfileSetupStore = createWithEqualityFn<State>((set) => ({
  renderPage: RENDER_PAGE.stepOne,
  setRenderPage: (renderPage: number) => set({ renderPage }),

  profileDetails: {} as iProfileSetupForm,
  setProfileDetails: (profileDetails: iProfileSetupForm) => set({ profileDetails }),
}));
