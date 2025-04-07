import { createWithEqualityFn } from "zustand/traditional";

export interface State {
  street: string;
  setStreet: (street: string) => void,
  province: {
    value: string | number,
    key: string,
    label: string,
  };
  setProvince: (province: {
    value: string | number,
    key: string,
    label: string,
  }) => void;
  city: {
    value: string | number,
    key: string,
    label: string,
  };
  setCity: (city: {
    value: string | number,
    key: string,
    label: string,
  }) => void,
  barangay: {
    value: string | number,
    key: string,
    label: string,
  };
  setBarangay: (barangay: {
    value: string | number,
    key: string,
    label: string,
  }) => void;
  zipCode: string;
  setZipCode: (zipCode: string) => void;
}

export const useMemberAddressStore = createWithEqualityFn<State>((set) => ({
  street: "",
  setStreet: (street: string) => set({ street }),
  province:  {
    value: "",
    key: "",
    label: "",
  },
  setProvince: (province: {
    value: string | number,
    key: string,
    label: string,
  }) => set({ province }),
  city: {
    value: "",
    key: "",
    label: "",
  },
  setCity: (city: {
    value: string | number,
    key: string,
    label: string,
  }) => set({ city }),
  barangay: {
    value: "",
    key: "",
    label: "",
  },
  setBarangay: (barangay: {
    value: string | number,
    key: string,
    label: string,
  }) => set({ barangay }),
  zipCode: "",
  setZipCode: (zipCode: string) => set({ zipCode }),
}));