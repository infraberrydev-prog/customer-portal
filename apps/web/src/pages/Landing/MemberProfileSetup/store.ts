import { createWithEqualityFn } from "zustand/traditional";
import { RENDER_PAGE } from "./config";
import { MemberProfileDisplay } from "../../../types/User/users";

// todo: remove this once API is ready
interface iDetailsForm {
  value: string;
}
export interface State {
  renderPage: number;
  setRenderPage: (renderPage: number) => void;

  memberProfileDetails: null | MemberProfileDisplay;
  setMemberProfileDetails: (
    memberProfileDetails: null | MemberProfileDisplay
  ) => void;

  faceBioPhoto: null | string;
  setFaceBioPhoto: (faceBioPhoto: null | string) => void;

  eSigPhoto: null | string;
  setESigPhoto: (eSigPhoto: null | string) => void;

  additionalInfoDetails: iDetailsForm | null;
  setAdditionalInfoDetails: (data: iDetailsForm | null) => void;

  cleanUpSetup: () => void;
}

export const useMemberProfileSetupStore = createWithEqualityFn<State>(
  (set) => ({
    renderPage: RENDER_PAGE.stepOne,
    setRenderPage: (renderPage: number) => set({ renderPage }),

    memberProfileDetails: null,
    setMemberProfileDetails: (
      memberProfileDetails: null | MemberProfileDisplay
    ) => set({ memberProfileDetails }),

    faceBioPhoto: null,
    setFaceBioPhoto: (faceBioPhoto: null | string) => set({ faceBioPhoto }),

    eSigPhoto: null,
    setESigPhoto: (eSigPhoto: null | string) => set({ eSigPhoto }),

    additionalInfoDetails: null,
    setAdditionalInfoDetails: (data: iDetailsForm | null) =>
      set({ additionalInfoDetails: data }),

    cleanUpSetup: () => {
      set({
        renderPage: RENDER_PAGE.stepOne,
        eSigPhoto: null,
        faceBioPhoto: null,
        additionalInfoDetails: null,
        memberProfileDetails: null,
      });
    },
  })
);
