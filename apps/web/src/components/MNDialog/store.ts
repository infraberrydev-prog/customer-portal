import { ReactNode } from "react";
import { createWithEqualityFn } from "zustand/traditional";

interface MNDialogComponent {
  dialogComponent: null | ReactNode;
}

interface MNDialogState {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  content: null | ReactNode;
  showDialog: ({ dialogComponent }: MNDialogComponent) => void;
  hideDialog: () => void;
}

export const useMNDialogStore = createWithEqualityFn<MNDialogState>((set) => ({
  isOpen: false,
  setIsOpen: (isOpen) => set({ isOpen }),

  content: null,

  showDialog: ({ dialogComponent }: MNDialogComponent) => {
    set((state) => ({ ...state, content: dialogComponent, isOpen: true }));
  },

  hideDialog: () =>
    set((state) => ({
      ...state,
      isOpen: false,
      component: undefined,
    })),
}));
