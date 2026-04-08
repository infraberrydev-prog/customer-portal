import { createWithEqualityFn } from "zustand/traditional";
import { iFormSearchDropdownProps } from "types/Global/global";
import { ReimbursementRequiredDocuments } from "services/loa-reimbursement/reimbursementRequest";
import { iPlan } from "utils/lib/planUtils";
import { MemberPlanStatusType } from "types/Global/constants";
import { FileWithUrl } from "types/Global/file";

export interface ReimbursementType {
  title: string;
  value: string;
  description?: string;
  documents?: ReimbursementRequiredDocuments;
}

export interface ReimbursementRequestor {
  accountType: string;
  externalId: string;
  isDependent: boolean;
  name: string;
  policyNo: string;
  plan: iPlan;
  principalId: string;
  policyStatus: MemberPlanStatusType;
}

export interface ReimbursementBankInfo {
  bankName: iFormSearchDropdownProps;
  accountNumber: string;
  accountHolder: string;
  chkTerms?: boolean;
}

export interface ReimbursementBankDetails {
  bankName: string;
  accountNumber: string;
  accountHolder: string;
}

export interface ReimbursementDocuments {
  documents: FileWithUrl[];
}

export interface StepComponentProps {
  updateSwiperHeight?: () => void;
}

export interface iSubmitReimbursementForm extends ReimbursementDocuments {
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string | null;
  gender: string;
  birthDate: string;
  policyNumber: string;
  cardNumber: string;
  plan: {
    code: string;
    description: string;
    addOn: string;
  };
  accountType: string;
  mobileNumber: string;
  emailAddress: string;
  bankName: string;
  accountNumber: string;
  accountName: string;
  principalAccount?: string | null;
  reimbursementType: string;
}

export interface iGetReimbursementPayorInfo {
  requestor: {
    name: string;
    accountType: string;
  };
  memberInformation: {
    firstName: string;
    middleName: string;
    lastName: string;
    suffix: string;
    gender: string;
    dateOfBirth: string;
  };
  cardInformation: {
    policyNumber: string;
    cardNumber: string;
    plan: {
      code: string;
      description: string;
      addOn: string;
    };
    accountType: string;
    mobileNumber: string;
    emailAddress: string;
    principalAccount?: string;
  };
}

type StepComponent = React.ComponentType<StepComponentProps>;

export interface State {
  reimbursementSteps: StepComponent[];
  setReimbursementSteps: (steps: StepComponent[]) => void;

  reimbursementRequestor: ReimbursementRequestor | null;
  setReimbursementRequestor: (summary: ReimbursementRequestor) => void;

  reimbursementConfirmDetailsInfo: iGetReimbursementPayorInfo | null;
  setReimbursementConfirmDetailsInfo: (
    summary: iGetReimbursementPayorInfo
  ) => void;

  reimbursementBankDetailsInfo: ReimbursementBankInfo | null;
  setReimbursementBankDetailsInfo: (summary: ReimbursementBankInfo) => void;

  reimbursementBankDetails: ReimbursementBankDetails | null;
  setReimbursementBankDetails: (summary: ReimbursementBankDetails) => void;

  searchBank: string | null;
  setSearchBank: (searchBank: string | null) => void;

  loadingBanks: boolean;
  setLoadingBanks: (loadingBanks: boolean) => void;

  isEditingBanks: boolean;
  setIsEditingBanks: (isEditingBanks: boolean) => void;

  reimbursementRequestType: ReimbursementType | null;
  setReimbursementRequestType: (summary: ReimbursementType) => void;

  generateIsClicked: boolean;
  setGenerateIsClicked: (generateIsClicked: boolean) => void;

  uploadedDocuments: ReimbursementDocuments | null;
  setUploadedDocuments: (documents: ReimbursementDocuments | null) => void;

  submitReimbursementInfo: iSubmitReimbursementForm | null;
  setSubmitReimbursementInfo: (summary: iSubmitReimbursementForm) => void;

  selectedExternalId: string | null;
  setSelectedExternalId: (selectedExternalId: string | null) => void;

  changeReimbursementType: boolean;
  setChangeReimbursementType: (changeReimbursementType: boolean) => void;

  reimbursementCurrentStep: number;
  setReimbursementCurrentStep: (reimbursementCurrentStep: number) => void;

  reimbursementTotalSteps: number;
  setReimbursementTotalSteps: (reimbursementTotalSteps: number) => void;

  cleanUpStoreReimbursement: () => void;
}

export const useReimbursementRequestInfoStore = createWithEqualityFn<State>(
  (set) => ({
    reimbursementSteps: [],
    setReimbursementSteps: (steps) => set({ reimbursementSteps: steps }),

    reimbursementRequestor: null,
    setReimbursementRequestor: (summary) =>
      set({ reimbursementRequestor: summary }),

    reimbursementConfirmDetailsInfo: null,
    setReimbursementConfirmDetailsInfo: (summary) =>
      set({ reimbursementConfirmDetailsInfo: summary }),

    reimbursementBankDetailsInfo: null,
    setReimbursementBankDetailsInfo: (summary) =>
      set({ reimbursementBankDetailsInfo: summary }),

    reimbursementBankDetails: null,
    setReimbursementBankDetails: (summary) =>
      set({ reimbursementBankDetails: summary }),

    searchBank: null,
    setSearchBank: (searchBank: string | null) => set({ searchBank }),

    loadingBanks: false,
    setLoadingBanks: (loadingBanks: boolean) => set({ loadingBanks }),

    isEditingBanks: false,
    setIsEditingBanks: (isEditingBanks: boolean) => set({ isEditingBanks }),

    reimbursementRequestType: null,
    setReimbursementRequestType: (summary) =>
      set({ reimbursementRequestType: summary }),

    generateIsClicked: false,
    setGenerateIsClicked: (generateIsClicked) =>
      set({ generateIsClicked: generateIsClicked }),

    uploadedDocuments: null,
    setUploadedDocuments: (documents) => set({ uploadedDocuments: documents }),

    submitReimbursementInfo: null,
    setSubmitReimbursementInfo: (summary) =>
      set({ submitReimbursementInfo: summary }),

    selectedExternalId: null,
    setSelectedExternalId: (selectedExternalId: string | null) =>
      set({ selectedExternalId }),

    changeReimbursementType: false,
    setChangeReimbursementType: (changeReimbursementType) =>
      set({ changeReimbursementType: changeReimbursementType }),

    reimbursementCurrentStep: 0,
    setReimbursementCurrentStep: (reimbursementCurrentStep: number) =>
      set({ reimbursementCurrentStep }),

    reimbursementTotalSteps: 0,
    setReimbursementTotalSteps: (reimbursementTotalSteps: number) =>
      set({ reimbursementTotalSteps }),

    cleanUpStoreReimbursement: () =>
      set({
        reimbursementSteps: [],
        reimbursementRequestor: null,
        reimbursementConfirmDetailsInfo: null,
        reimbursementBankDetails: null,
        reimbursementBankDetailsInfo: null,
        reimbursementRequestType: null,
        submitReimbursementInfo: null,
        uploadedDocuments: null,
        generateIsClicked: false,
        selectedExternalId: null,
        isEditingBanks: false,
        changeReimbursementType: false,
        reimbursementCurrentStep: 0,
        reimbursementTotalSteps: 0,
      }),
  })
);
