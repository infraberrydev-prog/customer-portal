import { createWithEqualityFn } from "zustand/traditional";
import { iSideMenuItem } from "../../types/Global/global";

interface MNSideMenuState {
  sideMenuItems: iSideMenuItem[];
  setSideMenuItems: (sideMenuItems: iSideMenuItem[]) => void;
}

export const useMNSideMenuStore = createWithEqualityFn<MNSideMenuState>(
  (set) => ({
    sideMenuItems: [],
    setSideMenuItems: (sideMenuItems: iSideMenuItem[]) =>
      set({ sideMenuItems }),
  })
);
