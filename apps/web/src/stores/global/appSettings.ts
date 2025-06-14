import { createWithEqualityFn } from "zustand/traditional";
import { iAppConfigSettings } from "../../types/Global/global";
import { createJSONStorage, persist } from "zustand/middleware";

export interface State {
  appSettings: iAppConfigSettings | null;
  setAppSettings: (appSettings: iAppConfigSettings | null) => void;
}

export const useAppSettingsStore = createWithEqualityFn<
  State,
  [["zustand/persist", State]]
>(
  persist(
    (set) => ({
      appSettings: null,
      setAppSettings: (appSettings: iAppConfigSettings | null) =>
        set({ appSettings }),
    }),
    {
      name: "appSettings", // name of the item in the storage (must be unique)
      storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
    }
  )
);
