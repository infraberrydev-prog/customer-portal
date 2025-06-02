import { createWithEqualityFn } from "zustand/traditional";
import { iLoaMemberDetails, LoaType } from "./dummy";
export interface LoaRequestInfoType {
  hospitalName: string;
  specialization: string;
  requestingDoctor?: string | null;
  dateOfAvailment: number;
  chiefComplaint: string;
}

export interface LoaDocuments {
  documents: File[];
}

interface StepComponentProps {
  updateSwiperHeight?: () => void;
}

type StepComponent = React.ComponentType<StepComponentProps>;

export interface State {
  loaRequestInfo: LoaRequestInfoType | null;
  setLoaRequestInfo: (summary: LoaRequestInfoType) => void;

  confirmDetailsInfo: iLoaMemberDetails | null;
  setConfirmDetailsInfo: (summary: iLoaMemberDetails) => void;

  loaRequestType: LoaType | null;
  setLoaRequestType: (summary: LoaType) => void;

  generateIsClicked: boolean;
  setGenerateIsClicked: (generateIsClicked: boolean) => void;

  uploadedDocuments: LoaDocuments | null;
  setUploadedDocuments: (documents: LoaDocuments) => void;

  //steps in loa
  loaSteps: StepComponent[];
  setLoaSteps: (steps: StepComponent[]) => void;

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

  uploadedDocuments: null,
  setUploadedDocuments: (documents) => set({ uploadedDocuments: documents }),

  loaSteps: [],
  setLoaSteps: (steps) => set({ loaSteps: steps }),

  cleanUpStore: () =>
    set({
      loaRequestInfo: null,
      uploadedDocuments: null,
      loaRequestType: null,
      confirmDetailsInfo: null,
      generateIsClicked: false,
      loaSteps: [],
    }),
}));
