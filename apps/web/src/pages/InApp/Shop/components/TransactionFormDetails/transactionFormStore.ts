import { Order } from "types/Shop/order";
import { createWithEqualityFn } from "zustand/traditional";

export type TransactionMode = "edit" | "view";

export interface State {
  mode: TransactionMode;
  setMode: (mode: TransactionMode) => void;

  order: Order;
  setOrder: (order: Order) => void;

  cleanUpStore: () => void;
}

const defaultOrder = {} as Order;

export const useTransactionFormStore = createWithEqualityFn<State>((set) => ({
  mode: "view",
  setMode: (pMode) => set({ mode: pMode }),

  // parent component should handle empty state of order data
  order: defaultOrder,
  setOrder: (pOrder) => set({ order: pOrder }),

  cleanUpStore: () => set({ mode: "view", order: defaultOrder }),
}));
