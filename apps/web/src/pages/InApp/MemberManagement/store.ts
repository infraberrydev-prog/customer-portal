import { createWithEqualityFn } from "zustand/traditional";
import { iFilterForm } from "components/Table/MNDataTableFilter/MNDataTableFilter";
import { iMemberResultBatchUpload } from "types/User/memberManagement";
import { iCardInformation, iMemberLinkedId } from "../../../types/User/users";
import { iMemberInfoForm } from "./MemberDetails/EditMemberDetails/MemberInfoForm/MemberInfoForm";
import { iEmployeeInfoForm } from "./MemberDetails/EditMemberDetails/EmploymentInfoForm/EmploymentInfoForm";
import {
  iCurrentAddressForm,
  iPermanentAddressForm,
} from "./MemberDetails/EditMemberDetails/AddressDetailsForm/AddressDetailsForm";
import { iGenericLookUpObj } from "../../../types/Global/global";
import { MemberAccountType } from "../../../types/Global/constants";

export interface MemberDetailsForm
  extends iMemberInfoForm,
    iEmployeeInfoForm,
    iCurrentAddressForm,
    iPermanentAddressForm {
  status: string;
  memberType: iGenericLookUpObj<MemberAccountType>;
  verifyIds?: iMemberLinkedId[];
  linkedIds?: iMemberLinkedId[];
  externalId: string;
  memberPhoto: string;
  cardInfo?: iCardInformation;
}

export interface State {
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

  memberResult: null | iMemberResultBatchUpload;
  setMemberResult: (uploadCompleted: iMemberResultBatchUpload) => void;

  resetUploadStore: () => void;

  progressValue: number;
  setProgressValue: (progressValue: number) => void;

  /* DETAILS */

  isEditMember: boolean;
  setIsEditMember: (isEditMember: boolean) => void;

  memberDetails: null | MemberDetailsForm;
  setMemberDetails: (memberDetails: null | MemberDetailsForm) => void;

  loadingMemberDetails: boolean;
  setLoadingMemberDetails: (loadingMemberDetails: boolean) => void;

  editMemberOnProgress: boolean;
  setEditMemberOnProgress: (editMemberOnProgress: boolean) => void;

  resetMemberDetails: () => void;
}

export const useMemberManagementStore = createWithEqualityFn<State>((set) => ({
  loadingMemberDetails: false,
  setLoadingMemberDetails: (loadingMemberDetails: boolean) =>
    set({ loadingMemberDetails }),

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

  editMemberOnProgress: false,
  setEditMemberOnProgress: (editMemberOnProgress) => set({ editMemberOnProgress }),

  resetMemberDetails: () =>
    set({
      memberDetails: null,
    }),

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
