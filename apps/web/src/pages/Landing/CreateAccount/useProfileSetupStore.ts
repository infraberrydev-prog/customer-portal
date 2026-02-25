import { createWithEqualityFn } from "zustand/traditional";
import { RENDER_PAGE } from "./config";
import { iProfileSetupForm } from "./CreateAccountSetup/ProfileSetup/ProfileSetup";

export interface State {
  renderPage: number;
  setRenderPage: (renderPage: number) => void;

  activationCode: string;
  setActivationCode: (activationCode: string) => void;

  profileDetails: iProfileSetupForm;
  setProfileDetails: (profileDetails: iProfileSetupForm) => void;

  cleanupSetupProfile: () => void;
}

export const useProfileSetupStore = createWithEqualityFn<State>((set) => ({
  renderPage: RENDER_PAGE.stepOne,
  setRenderPage: (renderPage: number) => set({ renderPage }),

  activationCode: "",
  setActivationCode: (activationCode: string) => set({ activationCode }),

  profileDetails: {} as iProfileSetupForm,
  setProfileDetails: (profileDetails: iProfileSetupForm) => set({ profileDetails }),

  cleanupSetupProfile: () => {
    set({
      renderPage: RENDER_PAGE.stepOne,
      activationCode: "",
      profileDetails: {} as iProfileSetupForm,
    });
  },
}));
