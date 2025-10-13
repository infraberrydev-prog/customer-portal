import { createWithEqualityFn } from "zustand/traditional";
import { iFormSearchDropdownProps } from "types/Global/global";
import { ReimbursementRequiredDocuments, SubmitReimbursementBERequest } from "services/loa-reimbursement/reimbursementRequest";
import { iPlan } from "utils/lib/planUtils";
import { MemberPlanStatusType } from "types/Global/constants";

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

// temporary solution before API integration to view file in new tab
export interface FileWithUrl extends File {
  url: string;
  file: File;
  id: string;
  name: string;
  size: number;
  progress: number;
}
export interface ReimbursementDocuments {
  //documents: File[];
  documents: FileWithUrl[];
}

export interface StepComponentProps {
  updateSwiperHeight?: () => void;
}

export interface ReimbursementDocument {
  url: string;
  name: string;
  type?: string;
}

export interface iSubmitReimbursementForm {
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
  documents: (File | ReimbursementDocument)[] | undefined;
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

// export const Reimbursement_TYPES: ReimbursementType[] = [
//   {
//     title: "Annual Physical Examination (APE)",
//     value: "annual physical examination (ape)",
//     description: "Travel, Personal Accident, etc.",
//     documents: ["Official receipt/s", "Medical certificate (if available)"],
//   },
//   {
//     title: "Antivenom",
//     value: "antivenom",
//     description: "Rabies, Tetanus Post Exposure, etc.",
//     documents: ["Official receipt/s", "Medical certificate (if available)"],
//   },
//   {
//     title: "Auto Immune Benefits",
//     value: "auto immune benefits",
//     description: "Travel, Personal Accident, etc.",
//     documents: ["Official receipt/s", "Medical certificate (if available)"],
//   },
//   {
//     title: "Companion Allowance",
//     value: "companion allowance",
//     description: "Travel, Personal Accident, etc.",
//     documents: ["Official receipt/s", "Medical certificate (if available)"],
//   },
//   {
//     title: "Consultation",
//     value: "consultation",
//     description: "Clinical assessment, and care planning",
//     documents: [
//       "Official receipt/s",
//       "Doctor's Prescription (for Meds)",
//       "Medical certificate (if available)",
//     ],
//   },
//   {
//     title: "Dental",
//     value: "dental",
//     description: "Tooth extraction, cleaning, fillings, etc.",
//     documents: ["Official receipt/s", "Medical certificate (if available)"],
//   },
//   {
//     title: "Emergency",
//     value: "emergency",
//     description: "Medical evacuation, etc.",
//     documents: [
//       "ER SOA",
//       "Official receipt/s",
//       "Discharge summary / medical abstract / medical certificate",
//       "Operative/surgical technique  (if member underwent a surgery)",
//       "Incident/police report (if availment was due to an accident)",
//       "Charge Slips",
//       "Certificate of Non-Availability of Medicines (If bought outside hospital premises)",
//     ],
//   },
//   {
//     title: "Free Newborn Coverage",
//     value: "free newborn coverage",
//     description: "Travel, Personal Accident, etc.",
//     documents: ["Official receipt/s", "Medical certificate (if available)"],
//   },
//   {
//     title: "Inpatient (IP)",
//     value: "inpatient",
//     description: "Surgery, room and board, etc.",
//     documents: [
//       "Summarized and itemized SOAs",
//       "Official receipt/s",
//       "Discharge summary / medical abstract / medical certificate",
//       "Operative/surgical technique (if member underwent a surgery)",
//       "Incident/police report (if availment was due to an accident)",
//       "Prescription (if meds is bought outside the hospital)",
//       "Charge Slips",
//     ],
//   },
//   {
//     title: "Mental Health Care Benefit",
//     value: "mental health care benefit",
//     description: "Travel, Personal Accident, etc.",
//     documents: ["Official receipt/s", "Medical certificate (if available)"],
//   },
//   {
//     title: "Optical",
//     value: "optical",
//     description: "Eye examination, prescription glasses, etc.",
//     documents: ["Official receipt/s", "Medical certificate (if available)"],
//   },
//   {
//     title: "Pharmacy / Medicine",
//     value: "pharmacy",
//     description: "Prescription drugs, etc.",
//     documents: [
//       "Official receipt/s",
//       "Doctor's Prescription (for Meds)",
//       "Medical certificate (if available)",
//     ],
//   },
//   {
//     title: "Procedure",
//     value: "procedure",
//     description: "Laboratory, diagnostics, and other procedures",
//     documents: [
//       "Official receipt/s",
//       "Medical certificate (if provided, doctor’s order can be waived",
//       "Doctor’s order",
//       "Charge Slips or Detailed/Itemized Charges",
//       "Police Report for cases as assault and vehicular accident",
//     ],
//   },
//   {
//     title: "Prophylaxis Injection",
//     value: "prophylaxis injection",
//     description: "Travel, Personal Accident, etc.",
//     documents: ["Official receipt/s", "Medical certificate (if available)"],
//   },
//   {
//     title: "Sports Coverage",
//     value: "sports coverage",
//     description: "Travel, Personal Accident, etc.",
//     documents: ["Official receipt/s", "Medical certificate (if available)"],
//   },
// ];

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

  submitReimbursementBEInfo: SubmitReimbursementBERequest | null;
  setSubmitReimbursementBEInfo: (summary: SubmitReimbursementBERequest) => void;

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

    submitReimbursementBEInfo: null,
    setSubmitReimbursementBEInfo: (summary) =>
      set({ submitReimbursementBEInfo: summary }),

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
        submitReimbursementBEInfo: null,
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
