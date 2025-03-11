import { persist } from "zustand/middleware";
import { createWithEqualityFn } from "zustand/traditional";
import { PAGE_VIEW_CONFIG } from "../../types/Global/constants";
import { PageView } from "../../types/Global/global";
import {
  AuthToken,
  AuthUser,
  ViewKppInformation,
} from "../../types/User/users";

export interface State {
  authUser: null | AuthUser;
  setAuthUser: (authUser: null | AuthUser) => void;

  authToken: null | AuthToken;
  setAuthToken: (authToken: null | AuthToken) => void;

  userKppProfile: null | ViewKppInformation;
  setUserKppProfile: (userKppProfile: null | ViewKppInformation) => void;

  pageView: PageView;
  setPageView: (pageView: PageView) => void;

  //TODO: transfer this in Permission somewhere... once API okay
  userAllowedUrls: string[];
  setUserAllowedUrls: (userAllowedUrls: string[]) => void;

  externalId: null | string;
  setExternalId: (externalId: null | string) => void;

  isKppMember: boolean;
  setIsKppMember: (isKppMember: boolean) => void;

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

      pageView: PAGE_VIEW_CONFIG.employee,
      setPageView: (pageView: PageView) => set({ pageView }),

      authToken: null,
      setAuthToken: (authToken: null | AuthToken) => set({ authToken }),

      userKppProfile: null,
      setUserKppProfile: (userKppProfile: null | ViewKppInformation) =>
        set({ userKppProfile }),

      cleanUpAuth: () =>
        set({
          authUser: null,
          userKppProfile: null,
          authToken: null,
          pageView: PAGE_VIEW_CONFIG.employee,
          userAllowedUrls: [],
        }),

      externalId: null,
      setExternalId: (externalId: null | string) => set({ externalId }),

      userAllowedUrls: [],
      setUserAllowedUrls: (userAllowedUrls: string[]) =>
        set({ userAllowedUrls }),

      isKppMember: false,
      setIsKppMember: (isKppMember: boolean) => set({ isKppMember }),
    }),
    {
      name: "authUser", // name of the item in the storage (must be unique)
      // storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
    }
  )
);
