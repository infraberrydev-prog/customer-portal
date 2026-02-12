import { createWithEqualityFn } from "zustand/traditional";
import { RENDER_PAGE } from "./config";

export interface State {
  renderPage: number;
  setRenderPage: (renderPage: number) => void;

  emailAddress: string;
  emailAddressDisplay: string;
  prevEmailAddress: string;
  password: string;
  notVerified: boolean;
  isLocked: boolean;
  otpError: string;
  token: string;
  setToken: (token: string) => void;
  setEmailAddress: (emailAddress: string) => void;
  setEmailAddressDisplay: (emailAddressDisplay: string) => void;
  setPrevEmailAddress: (prevEmailAddress: string) => void;
  setPassword: (password: string) => void;
  setNotVerified: (notVerified: boolean) => void;
  setIsLocked: (isLocked: boolean) => void;
  setOtpError: (otpError: string) => void;
  resetLoginForm: () => void;

  activationSuccess: boolean;
  isLoadingActivation: boolean;
  redirectionActivateProduct: boolean;
  setActivationSuccess: (activationSuccess: boolean) => void;
  setIsLoadingActivation: (isLoadingActivation: boolean) => void;
  setRedirectionActivateProduct: (redirectionActivateProduct: boolean) => void;
  resetActivationPurchase: () => void;
}

export const useLoginStore = createWithEqualityFn<State>((set) => ({
  renderPage: RENDER_PAGE.login,
  setRenderPage: (renderPage: number) => set({ renderPage }),

  emailAddress: "",
  emailAddressDisplay: "",
  prevEmailAddress: "",
  password: "",
  notVerified: false,
  isLocked: false,
  otpError: "",
  token: "",
  setEmailAddress: (emailAddress: string) => set({ emailAddress }),
  setEmailAddressDisplay: (emailAddressDisplay: string) =>
    set({ emailAddressDisplay }),
  setPrevEmailAddress: (prevEmailAddress: string) => set({ prevEmailAddress }),
  setPassword: (password: string) => set({ password }),
  setNotVerified: (notVerified: boolean) => set({ notVerified }),
  setIsLocked: (isLocked: boolean) => set({ isLocked }),
  setOtpError: (otpError: string) => set({ otpError }),
  setToken: (token: string) => set({ token }),

  resetLoginForm: () =>
    set({
      emailAddress: "",
      emailAddressDisplay: "",
      prevEmailAddress: "",
      password: "",
      otpError: "",
      token: "",
      notVerified: false,
      isLocked: false,
    }),

  activationSuccess: false,
  isLoadingActivation: false,
  redirectionActivateProduct: false,
  setActivationSuccess: (activationSuccess: boolean) => set({ activationSuccess }),
  setIsLoadingActivation: (isLoadingActivation: boolean) => set({ isLoadingActivation }),
  setRedirectionActivateProduct: (redirectionActivateProduct: boolean) => set({ redirectionActivateProduct }),
  resetActivationPurchase: () => 
    set({
      activationSuccess: false,
      isLoadingActivation: false,
      redirectionActivateProduct: false,
    })
}));
