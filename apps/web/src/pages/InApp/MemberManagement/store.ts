import { createWithEqualityFn } from "zustand/traditional";
import { iFilterForm } from "components/Table/MNDataTableFilter/MNDataTableFilter";
import { iMemberResultBatchUpload } from "types/User/memberManagement";

export interface iMemberLinkedID {
  id: number;
  idType: string;
  idLogoURL: string;
  idIsVerified: boolean;
  idNumber: string;
  idDateVerified: string;
  idImagesURL?: string[];
}

interface iMemberProps {
  status: string;
  memberType: "lgu" | "employee";
  memberLinkedIds?: iMemberLinkedID[];
  memberOtherLinkedIds?: iMemberLinkedID[];
}

export interface State {
  isEditMember: boolean;
  setIsEditMember: (isEditMember: boolean) => void;

  selectedFilters: null | iFilterForm;
  setSelectedFilters: (selectedFilters: iFilterForm | null) => void;

  selectedSort: null | string;
  setSelectedSort: (selectedSort: string | null) => void;

  fileSelected: File | null;
  onFileSelected: (fileSelected: File | null) => void;

  fileError: boolean;
  onFileError: (fileError: boolean) => void;

  isSubmitted: boolean;
  setIsSubmitted: (isSubmitted: boolean) => void;

  uploadingOnprogress: boolean;
  setUploadingOnprogress: (uploadingOnprogress: boolean) => void;

  uploadCompleted: boolean;
  setUploadCompleted: (uploadCompleted: boolean) => void;

  memberDetails: null | iMemberProps;
  setMemberDetails: (memberDetails: null | iMemberProps) => void;

  memberResult: null | iMemberResultBatchUpload;
  setMemberResult: (uploadCompleted: iMemberResultBatchUpload) => void;

  progressValue: number;
  setProgressValue: (progressValue: number) => void;

  resetUploadStore: () => void;
}

export const useMemberManagementStore = createWithEqualityFn<State>((set) => ({
  isEditMember: false,
  setIsEditMember: (isEditMember) => set({ isEditMember }),

  selectedFilters: null,
  setSelectedFilters: (selectedFilters) => set({ selectedFilters }),

  selectedSort: null,
  setSelectedSort: (selectedSort) => set({ selectedSort }),

  fileSelected: null,
  onFileSelected: (fileSelected) => set({ fileSelected }),

  fileError: false,
  onFileError: (fileError) => set({ fileError }),

  isSubmitted: false,
  setIsSubmitted: (isSubmitted) => set({ isSubmitted }),

  uploadingOnprogress: false,
  setUploadingOnprogress: (uploadingOnprogress) => set({ uploadingOnprogress }),

  uploadCompleted: false,
  setUploadCompleted: (uploadCompleted) => set({ uploadCompleted }),

  memberDetails: null,
  setMemberDetails: (memberDetails) => set({ memberDetails }),

  memberResult: null,
  setMemberResult: (memberResult) => set({ memberResult }),

  progressValue: 0,
  setProgressValue: (progressValue) => set({ progressValue }),

  resetUploadStore: () =>
    set({
      fileSelected: null,
      fileError: false,
      isSubmitted: false,
      uploadingOnprogress: false,
      uploadCompleted: false,
      isEditMember: false,
      memberResult: null,
      progressValue: 0,
    }),
}));
