import { createWithEqualityFn } from "zustand/traditional";
import { iLoaMemberDetails } from "./dummy";

export interface LoaRequestInfoType {
  hospitalName: string;
  specialization: string;
  requestingDoctor?: string | null;
  dateOfAvailment: number;
  chiefComplaint: string;
}

export interface State {
  loaRequestInfo: LoaRequestInfoType | null;
  setLoaRequestInfo: (summary: LoaRequestInfoType) => void;

  confirmDetailsInfo: iLoaMemberDetails | null;
  setConfirmDetailsInfo: (summary: iLoaMemberDetails) => void;

  loaRequestType: string | null;
  setLoaRequestType: (summary: string) => void;

  generateIsClicked: boolean;
  setGenerateIsClicked: (generateIsClicked: boolean) => void;

  cleanUpStore: () => void;
}

export const useLoaRequestInfoStore = createWithEqualityFn<State>((set) => ({
  loaRequestInfo: null,
  setLoaRequestInfo: (summary) => set({ loaRequestInfo: summary }),

  confirmDetailsInfo: null,
  setConfirmDetailsInfo: (summary) => set({ confirmDetailsInfo: summary }),

  loaRequestType: null,
  setLoaRequestType: (summary) => set({ loaRequestType: summary }),

  generateIsClicked: false,
  setGenerateIsClicked: (generateIsClicked) =>
    set({ generateIsClicked: generateIsClicked }),

  cleanUpStore: () =>
    set({
      loaRequestInfo: null,

      loaRequestType: null,
      confirmDetailsInfo: null,
      generateIsClicked: false,
    }),
}));
