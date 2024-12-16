import { ReactNode } from "react";
import { createWithEqualityFn } from "zustand/traditional";

interface MNDialogComponent {
  dialogComponent: null | ReactNode;
  hideCloseBtn?: boolean;
}

interface MNDialogState {
  isOpen: boolean;
  hideCloseBtn: boolean;
  setIsOpen: (isOpen: boolean) => void;
  content: null | ReactNode;
  showDialog: ({ dialogComponent, hideCloseBtn }: MNDialogComponent) => void;
  hideDialog: () => void;

  customDialogDismiss: () => void;
  setCustomDialogDismiss: (customDialogDismiss: () => void) => void;
}

export const useMNDialogStore = createWithEqualityFn<MNDialogState>(
  (set, get) => ({
    isOpen: false,
    setIsOpen: (isOpen) => set({ isOpen }),

    content: null,
    hideCloseBtn: false,

    showDialog: ({
      dialogComponent,
      hideCloseBtn = false,
    }: MNDialogComponent) => {
      set((state) => ({
        ...state,
        content: dialogComponent,
        isOpen: true,
        hideCloseBtn: hideCloseBtn,
      }));
    },

    customDialogDismiss: () => {},
    setCustomDialogDismiss: (customDialogDismiss: () => void) =>
      set({ customDialogDismiss }),

    hideDialog: () => {
      const customDismiss = get().customDialogDismiss;
      if (customDismiss) {
        customDismiss();
      }
      set((state) => ({
        ...state,
        isOpen: false,
        component: undefined,
        customDialogDismiss: () => {},
      }));
    },
  })
);
