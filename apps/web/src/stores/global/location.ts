import { createWithEqualityFn } from "zustand/traditional";
import { Province } from "../../types/User/location";

export interface State {
  provinces: Province[] | null;
  setProvinces: (provinces: Province[] | null) => void;

  // selectedProvince: Province | null;
  // setSelectedProvince: (selectedProvince: Province | null) => void;
}

export const useLocationStore = createWithEqualityFn<State>((set) => ({
  provinces: null,
  setProvinces: (provinces: Province[] | null) => set({ provinces }),

  // selectedProvince: null,
  // setSelectedProvince: (selectedProvince: Province | null) =>
  //   set({ selectedProvince }),
}));
