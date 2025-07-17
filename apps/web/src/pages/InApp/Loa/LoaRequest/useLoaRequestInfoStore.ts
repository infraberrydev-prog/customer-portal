import { createWithEqualityFn } from "zustand/traditional";
// import { LoaType } from "./dummy";
import { SubmitLoaRequest } from "services/loa-reimbursement/loaRequest";
import { Coverage } from "types/Loa/Loa";

export interface LoaRequestor {
  accountType: string;
  externalId: string;
  isDependent: boolean;
  name: string;
  plan: {
    code: string;
    description: string;
    addOn: string;
  };
  principalId: string;
  accountCode?: string;
  cardNo?: string;
}

export interface LoaRequestInfoType {
  hospitalName: string;
  specialization: string;
  physician: string;
  dateOfAvailment?: number;
  chiefComplaint: string;
  procedure?: string | null;
  documents?: File[] | null;
  cptCode?: string;
}

export interface FileWithUrl extends File {
  url: string;
  file?: File;
}

export interface LoaDocuments {
  documents: FileWithUrl[];
}

interface StepComponentProps {
  updateSwiperHeight?: () => void;
}

export interface iGetLoaPayorInfo {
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
export interface iSubmitLoaForm extends LoaRequestInfoType {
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
  // LoaRequestInfoType fields are inherited:
  // hospitalName: string;
  // specialization: string;
  // physician: string;
  // dateOfAvailment?: number;
  // chiefComplaint: string;
  // procedure?: string | null;
  // documents?: File[] | null;
}

type StepComponent = React.ComponentType<StepComponentProps>;

export interface State {
  loaSteps: StepComponent[];
  setLoaSteps: (steps: StepComponent[]) => void;

  loaRequestor: LoaRequestor | null;
  setLoaRequestor: (summary: LoaRequestor) => void;

  loaRequestInfo: LoaRequestInfoType | null;
  setLoaRequestInfo: (summary: LoaRequestInfoType) => void;

  confirmDetailsInfo: iGetLoaPayorInfo | null;
  setConfirmDetailsInfo: (summary: iGetLoaPayorInfo) => void;

  loaRequestType: Coverage | null;
  setLoaRequestType: (summary: Coverage) => void;

  generateIsClicked: boolean;
  setGenerateIsClicked: (generateIsClicked: boolean) => void;

  uploadedDocuments: LoaDocuments | null;
  setUploadedDocuments: (documents: LoaDocuments | null) => void;

  selectedExternalId: string | null;
  setSelectedExternalId: (selectedExternalId: string | null) => void;

  submitLoaInfo: iSubmitLoaForm | null;
  setSubmitLoaInfo: (summary: iSubmitLoaForm) => void;

  submitLoaAPIInfo: SubmitLoaRequest | null;
  setSubmitLoaAPIInfo: (summary: SubmitLoaRequest) => void;

  changeProcedureType: boolean;
  setChangeProcedureType: (changeProcedureType: boolean) => void;

  loaCurrentStep: number;
  setLoaCurrentStep: (loaCurrentStep: number) => void;

  facilityCode: number;
  setFacilityCode: (facilityCode: number) => void;

  physicianCode: string | null;
  setPhysicianCode: (physicianCode: string | null) => void;

  loaTotalSteps: number;
  setLoaTotalSteps: (loaTotalSteps: number) => void;

  cleanUpStore: () => void;
}

export const useLoaRequestInfoStore = createWithEqualityFn<State>((set) => ({
  loaSteps: [],
  setLoaSteps: (steps) => set({ loaSteps: steps }),

  loaRequestor: null,
  setLoaRequestor: (summary) => set({ loaRequestor: summary }),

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

  selectedExternalId: null,
  setSelectedExternalId: (selectedExternalId: string | null) =>
    set({ selectedExternalId }),

  submitLoaInfo: null,
  setSubmitLoaInfo: (summary) => set({ submitLoaInfo: summary }),

  submitLoaAPIInfo: null,
  setSubmitLoaAPIInfo: (summary) => set({ submitLoaAPIInfo: summary }),

  changeProcedureType: false,
  setChangeProcedureType: (changeProcedureType) =>
    set({ changeProcedureType: changeProcedureType }),

  loaCurrentStep: 0,
  setLoaCurrentStep: (loaCurrentStep: number) => set({ loaCurrentStep }),

  facilityCode: 0,
  setFacilityCode: (facilityCode: number) => set({ facilityCode }),

  physicianCode: null,
  setPhysicianCode: (physicianCode: string | null) => set({ physicianCode }),

  loaTotalSteps: 0,
  setLoaTotalSteps: (loaTotalSteps: number) => set({ loaTotalSteps }),

  cleanUpStore: () =>
    set({
      loaRequestor: null,
      loaRequestInfo: null,
      uploadedDocuments: null,
      loaRequestType: null,
      confirmDetailsInfo: null,
      generateIsClicked: false,
      selectedExternalId: null,
      submitLoaInfo: null,
      submitLoaAPIInfo: null,
      loaSteps: [],
      changeProcedureType: false,
      facilityCode: 0,
      physicianCode: null,
      loaCurrentStep: 0,
      loaTotalSteps: 0,
    }),
}));
