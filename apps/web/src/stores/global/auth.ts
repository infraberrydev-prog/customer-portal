import { persist } from "zustand/middleware";
import { createWithEqualityFn } from "zustand/traditional";
import { PAGE_VIEW_CONFIG } from "../../types/Global/constants";
import { PageView } from "../../types/Global/global";

export interface State {
  authUser: null | { [x: string]: string }; // todo: update the authuser Typings
  setAuthUser: (authUser: null | { [x: string]: string }) => void;

  pageView: PageView;
  setPageView: (pageView: PageView) => void;

  //TODO: transfer this in Permission somewhere... once API okay
  userAllowedUrls: string[];
  setUserAllowedUrls: (userAllowedUrls: string[]) => void;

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

      cleanUpAuth: () =>
        set({
          authUser: null,
          pageView: PAGE_VIEW_CONFIG.employee,
          userAllowedUrls: [],
        }),

      userAllowedUrls: [],
      setUserAllowedUrls: (userAllowedUrls: string[]) =>
        set({ userAllowedUrls }),
    }),
    {
      name: "authUser", // name of the item in the storage (must be unique)
      // storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
    }
  )
);
