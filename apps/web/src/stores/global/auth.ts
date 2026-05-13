import { persist } from "zustand/middleware";
import { createWithEqualityFn } from "zustand/traditional";
import {
  AuthToken,
  AuthUser,
  ViewKppInformation,
  iMultiplePolicyData,
} from "types/User/users";
import { HomeOption, iGenericLookUpObj } from "types/Global/global";

export interface State {
  authUser: null | AuthUser;
  setAuthUser: (authUser: null | AuthUser) => void;

  //mutiple policy
  authMultiplePolicy: null | iMultiplePolicyData[];
  setAuthMultiplePolicy: (authUser: null | iMultiplePolicyData[]) => void;

  authToken: null | AuthToken;
  setAuthToken: (authToken: null | AuthToken) => void;

  authUserPayor: null | iGenericLookUpObj<string>;
  setAuthUserPayor: (authUserPayor: null | iGenericLookUpObj<string>) => void;

  userKppProfile: null | ViewKppInformation;
  setUserKppProfile: (userKppProfile: null | ViewKppInformation) => void;

  //TODO: transfer this in Permission somewhere... once API okay
  userAllowedUrls: string[];
  setUserAllowedUrls: (userAllowedUrls: string[]) => void;

  userAllowedHomeOptions: HomeOption[];
  setUserAllowedHomeOptions: (userAllowedHomeOptions: HomeOption[]) => void;

  isPayor: boolean;
  setIsPayor: (isPayor: boolean) => void;

  isDependentAccount: boolean;
  setIsDependentAccount: (isDependentAccount: boolean) => void;

  isPrincipalAccount: boolean;
  setIsPrincipalAccount: (isDependentAccount: boolean) => void;

  accountCode: string | null;
  setAccountCode: (accountCode: string | null) => void;

  isProvider: boolean;
  setIsProvider: (isProvider: boolean) => void;

  cleanUpAuth: () => void;
}

export const useAuthStore = createWithEqualityFn<
  State,
  [["zustand/persist", State]]
>(
  persist(
    (set) => ({
      authUser: null,
      setAuthUser: (authUser) => set({ authUser }),

      // Add missing authMultiplePolicy and setAuthMultiplePolicy
      authMultiplePolicy: null,
      setAuthMultiplePolicy: (
        authMultiplePolicy: null | iMultiplePolicyData[]
      ) => set({ authMultiplePolicy }),

      authUserPayor: null,
      setAuthUserPayor: (authUserPayor: null | iGenericLookUpObj<string>) =>
        set({ authUserPayor }),

      authToken: null,
      setAuthToken: (authToken: null | AuthToken) => set({ authToken }),

      userKppProfile: null,
      setUserKppProfile: (userKppProfile: null | ViewKppInformation) =>
        set({ userKppProfile }),

      isPayor: false,
      setIsPayor: (isPayor: boolean) => set({ isPayor }),

      isDependentAccount: false,
      setIsDependentAccount: (isDependentAccount: boolean) =>
        set({ isDependentAccount }),

      isPrincipalAccount: false,
      setIsPrincipalAccount: (isPrincipalAccount: boolean) =>
        set({ isPrincipalAccount }),

      accountCode: null,
      setAccountCode: (accountCode: string | null) => set({ accountCode }),

      isProvider: false,
      setIsProvider: (isProvider: boolean) => set({ isProvider }),

      cleanUpAuth: () =>
        set({
          authUser: null,
          authMultiplePolicy: null,
          userKppProfile: null,
          authToken: null,
          userAllowedUrls: [],
          authUserPayor: null,
          isPayor: false,
          isDependentAccount: false,
          isPrincipalAccount: false,
          accountCode: null,
          isProvider: false,
        }),

      userAllowedUrls: [],
      setUserAllowedUrls: (userAllowedUrls: string[]) =>
        set({ userAllowedUrls }),

      userAllowedHomeOptions: [] as HomeOption[],
      setUserAllowedHomeOptions: (userAllowedHomeOptions: HomeOption[]) =>
        set({ userAllowedHomeOptions }),
    }),
    {
      name: "authUser", // name of the item in the storage (must be unique)
      // storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
    }
  )
);
