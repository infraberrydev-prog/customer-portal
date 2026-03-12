import { createWithEqualityFn } from "zustand/traditional";
import { persist } from "zustand/middleware";
import { RENDER_PAGE } from "./config";
import { iProfileSetupForm } from "./CreateAccountSetup/ProfileSetup/ProfileSetup";
import { SignUpUserParams } from "utils/hooks/useProductActivation";

export interface State {
  renderPage: number;
  setRenderPage: (renderPage: number) => void;

  activationCode: string;
  setActivationCode: (activationCode: string) => void;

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

      activationCode: "",
      setActivationCode: (activationCode: string) => set({ activationCode }),

      profileDetails: {} as iProfileSetupForm,
      setProfileDetails: (profileDetails: iProfileSetupForm) => set({ profileDetails }),

      newSignupUser: {} as SignUpUserParams,
      setNewSignupUser: (newSignupUser: SignUpUserParams) => set({ newSignupUser }),

      cleanupSetupProfile: () => {
        set({
          renderPage: RENDER_PAGE.stepOne,
          activationCode: "",
          profileDetails: {} as iProfileSetupForm,
          newSignupUser: {} as SignUpUserParams,
        });
      },
    }),
    {
      name: "profile-setup-store",
      partialize: (state) => ({
        activationCode: state.activationCode,
      }),
    }
  )
);
