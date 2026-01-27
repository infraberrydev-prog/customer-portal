import { createWithEqualityFn } from "zustand/traditional";
import { RENDER_PAGE } from "./config";

export interface State {
  renderPage: number;
  setRenderPage: (renderPage: number) => void;

  emailAddress: string;
  emailAddressDisplay: string;
  prevEmailAddress: string;
  password: string;
  setEmailAddress: (emailAddress: string) => void;
  setEmailAddressDisplay: (emailAddressDisplay: string) => void;
  setPrevEmailAddress: (prevEmailAddress: string) => void;
  setPassword: (password: string) => void;
  resetLoginStore: () => void;

  notVerified: boolean;
  setNotVerified: (notVerified: boolean) => void;

  isLocked: boolean;
  setIsLocked: (isLocked: boolean) => void;

  otpError: string;
  setOtpError: (otpError: string) => void;

  token: string;
  setToken: (token: string) => void;

  emailRedirected: boolean;
  setEmailRedirected: (emailRedirected: boolean) => void;
}

export const useLoginStore = createWithEqualityFn<State>((set) => ({
  renderPage: RENDER_PAGE.login,
  setRenderPage: (renderPage: number) => set({ renderPage }),

  emailAddress: "",
  emailAddressDisplay: "",
  prevEmailAddress: "",
  password: "",
  setEmailAddress: (emailAddress: string) => set({ emailAddress }),
  setEmailAddressDisplay: (emailAddressDisplay: string) =>
    set({ emailAddressDisplay }),
  setPrevEmailAddress: (prevEmailAddress: string) => set({ prevEmailAddress }),
  setPassword: (password: string) => set({ password }),
  resetLoginStore: () =>
    set({
      emailAddress: "",
      emailAddressDisplay: "",
      prevEmailAddress: "",
      password: "",
      otpError: "",
      token: "",
    }),

  notVerified: false,
  setNotVerified: (notVerified: boolean) => set({ notVerified }),

  isLocked: false,
  setIsLocked: (isLocked: boolean) => set({ isLocked }),

  otpError: "",
  setOtpError: (otpError: string) => set({ otpError }),

  token: "",
  setToken: (token: string) => set({ token }),

  emailRedirected: false,
  setEmailRedirected: (emailRedirected: boolean) => set({ emailRedirected }),
}));
