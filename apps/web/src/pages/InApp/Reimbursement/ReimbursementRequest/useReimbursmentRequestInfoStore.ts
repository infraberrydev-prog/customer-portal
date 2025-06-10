import { createWithEqualityFn } from "zustand/traditional";
import { iReimbursementMemberDetails, ReimbursementType } from "./dummy";
import { iFormSearchDropdownProps } from "types/Global/global";

export interface ReimbursementRequestor {
  name: string;
  type: string;
}

export interface ReimbursementBankInfo {
  bankName: iFormSearchDropdownProps;
  accountNumber: string;
  accountName: string;
  chkTerms: boolean;
}

// temporary solution before API integration to view file in new tab
export interface FileWithUrl extends File {
  url: string;
}
export interface ReimbursementDocuments {
  //documents: File[];
  documents: FileWithUrl[];
}

export interface StepComponentProps {
  updateSwiperHeight?: () => void;
}

type StepComponent = React.ComponentType<StepComponentProps>;

export interface State {
  reimbursementSteps: StepComponent[];
  setReimbursementSteps: (steps: StepComponent[]) => void;

  reimbursementRequestor: ReimbursementRequestor | null;
  setReimbursementRequestor: (summary: ReimbursementRequestor) => void;

  reimbursementConfirmDetailsInfo: iReimbursementMemberDetails | null;
  setReimbursementConfirmDetailsInfo: (summary: iReimbursementMemberDetails) => void;

  reimbursementBankDetailsInfo: ReimbursementBankInfo | null;
  setReimbursementBankDetailsInfo: (summary: ReimbursementBankInfo) => void;

  searchBank: string | null;
  setSearchBank: (searchBank: string | null) => void;

  loadingBanks: boolean;
  setLoadingBanks: (loadingBanks: boolean) => void;

  reimbursementRequestType: ReimbursementType | null;
  setReimbursementRequestType: (summary: ReimbursementType) => void;  

  generateIsClicked: boolean;
  setGenerateIsClicked: (generateIsClicked: boolean) => void;

  uploadedDocuments: ReimbursementDocuments | null;
  setUploadedDocuments: (documents: ReimbursementDocuments) => void;

  cleanUpStore: () => void;
}

export const useReimbursementRequestInfoStore = createWithEqualityFn<State>((set) => ({
  reimbursementSteps: [],
  setReimbursementSteps: (steps) => set({ reimbursementSteps: steps }),

  reimbursementRequestor: null,
  setReimbursementRequestor: (summary) => set({ reimbursementRequestor: summary }),

  reimbursementConfirmDetailsInfo: null,
  setReimbursementConfirmDetailsInfo: (summary) => set({ reimbursementConfirmDetailsInfo: summary }),

  reimbursementBankDetailsInfo: null,
  setReimbursementBankDetailsInfo: (summary) => set({ reimbursementBankDetailsInfo: summary }),

  searchBank: null,
  setSearchBank: (searchBank: string | null) => set({ searchBank }),

  loadingBanks: false,
  setLoadingBanks: (loadingBanks: boolean) => set({ loadingBanks }),
  
  reimbursementRequestType: null,
  setReimbursementRequestType: (summary) => set({ reimbursementRequestType: summary }),

  generateIsClicked: false,
  setGenerateIsClicked: (generateIsClicked) => set({ generateIsClicked: generateIsClicked }),

  uploadedDocuments: null,
  setUploadedDocuments: (documents) => set({ uploadedDocuments: documents }),

  cleanUpStore: () =>
    set({
      reimbursementSteps: [],
      reimbursementRequestor: null,
      reimbursementConfirmDetailsInfo: null,
      reimbursementBankDetailsInfo: null,
      reimbursementRequestType: null,
      uploadedDocuments: null,
      generateIsClicked: false,
    }),
}));
