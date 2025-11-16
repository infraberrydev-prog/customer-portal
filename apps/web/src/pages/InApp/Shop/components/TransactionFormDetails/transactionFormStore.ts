import { GetOrderDataResponse, Order } from "types/Shop/order";
import { createWithEqualityFn } from "zustand/traditional";

export type TransactionMode = "edit" | "view";

export interface State {
  mode: TransactionMode;
  setMode: (mode: TransactionMode) => void;

  order: Order;
  setOrder: (order: Order) => void;

  orderCatalog: GetOrderDataResponse;
  setOrderCatalog: (orderCatalog: GetOrderDataResponse) => void;

  totalAmount: number;
  setTotalAmount: (amount: number) => void;

  cleanUpStore: () => void;
}

const defaultOrder = {} as Order;
const defaultOrderCatalog = {} as GetOrderDataResponse;

export const useTransactionFormStore = createWithEqualityFn<State>((set) => ({
  mode: "view",
  setMode: (pMode) => set({ mode: pMode }),

  // parent component should handle empty state of order data
  order: defaultOrder,
  setOrder: (pOrder) => set({ order: pOrder }),

  orderCatalog: defaultOrderCatalog,
  setOrderCatalog: (pOrderCatalog) => set({ orderCatalog: pOrderCatalog }),

  totalAmount: 0,
  setTotalAmount: (amount) => set({ totalAmount: amount }),

  cleanUpStore: () =>
    set({
      mode: "view",
      order: defaultOrder,
      orderCatalog: defaultOrderCatalog,
    }),
}));
