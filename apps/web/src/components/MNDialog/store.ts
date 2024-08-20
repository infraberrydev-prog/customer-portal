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
}

export const useMNDialogStore = createWithEqualityFn<MNDialogState>((set) => ({
  isOpen: false,
  setIsOpen: (isOpen) => set({ isOpen }),

  content: null,
  hideCloseBtn: false,

  showDialog: ({ dialogComponent, hideCloseBtn = false }: MNDialogComponent) => {
    set((state) => ({ ...state, content: dialogComponent, isOpen: true, hideCloseBtn: hideCloseBtn }));
  },

  hideDialog: () =>
    set((state) => ({
      ...state,
      isOpen: false,
      component: undefined,
    })),
}));
