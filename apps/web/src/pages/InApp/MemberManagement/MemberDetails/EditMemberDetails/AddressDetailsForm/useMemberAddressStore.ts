import { createWithEqualityFn } from "zustand/traditional";

export interface State {
  street: string;
  setStreet: (street: string) => void,
  province: {
    code: string | number;
    description: string;
  };
  setProvince: (province: {
    code: string;
    description: string;
  }) => void;
  city: {
    code: string;
    description: string;
  };
  setCity: (city: {
    code: string;
    description: string;
  }) => void,
  barangay: {
    code: string;
    description: string;
  };
  setBarangay: (barangay: {
    code: string;
    description: string;
  }) => void;
  zipCode: string;
  setZipCode: (zipCode: string) => void;
}

export const useMemberAddressStore = createWithEqualityFn<State>((set) => ({
  street: "",
  setStreet: (street: string) => set({ street }),
  province:  {
    code: "",
    description: "",
  },
  setProvince: (province: {
    code: string,
    description: string,
  }) => set({ province }),
  city: {
    code: "",
    description: "",
  },
  setCity: (city: {
    code: string,
    description: string,
  }) => set({ city }),
  barangay: {
    code: "",
    description: "",
  },
  setBarangay: (barangay: {
    code: string,
    description: string,
  }) => set({ barangay }),
  zipCode: "",
  setZipCode: (zipCode: string) => set({ zipCode }),
}));