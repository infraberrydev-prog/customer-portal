import { createWithEqualityFn } from "zustand/traditional";
import { persist } from "zustand/middleware";
import { RENDER_PAGE } from "./config";
import { iProfileSetupForm } from "./CreateAccountSetup/ProfileSetup/ProfileSetup";
import { SignUpUserParams } from "utils/hooks/useProductActivation";

interface ActivationSources {
  code: string;
  source: "login" | "signup" | "home";
}

export interface State {
  renderPage: number;
  setRenderPage: (renderPage: number) => void;

  activationSources: ActivationSources | null;
  setActivationSources: (activationSources: ActivationSources | null) => void;

  profileDetails: iProfileSetupForm;
  setProfileDetails: (profileDetails: iProfileSetupForm) => void;

  newSignupUser: SignUpUserParams;
  setNewSignupUser: (newSignupUser: SignUpUserParams) => void;

  cleanupSetupProfile: () => void;
}

export const useProfileSetupStore = createWithEqualityFn<State>()(
  persist(
    (set) => ({
      renderPage: RENDER_PAGE.stepOne,
      setRenderPage: (renderPage: number) => set({ renderPage }),

      activationSources: null,
      setActivationSources: (activationSources: ActivationSources | null) => set({ activationSources }),

      profileDetails: {} as iProfileSetupForm,
      setProfileDetails: (profileDetails: iProfileSetupForm) => set({ profileDetails }),

      newSignupUser: {} as SignUpUserParams,
      setNewSignupUser: (newSignupUser: SignUpUserParams) => set({ newSignupUser }),

      cleanupSetupProfile: () => {
        set({
          renderPage: RENDER_PAGE.stepOne,
          activationSources: null,
          profileDetails: {} as iProfileSetupForm,
          newSignupUser: {} as SignUpUserParams,
        });
      },
    }),
    {
      name: "profile-setup-store",
      partialize: (state) => ({
        activationSources: state.activationSources,
      }),
    }
  )
);
