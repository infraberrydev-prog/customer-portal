import { GetOrderDataResponse, Order } from "types/Shop/order";
import { createWithEqualityFn } from "zustand/traditional";
import { TransactionForm } from "./form";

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

  formFields: TransactionForm;
  setFormFields: (fields: Partial<TransactionForm>) => void;

  quantities: Record<number, number>;
  updateQuantity: (id: number, qty: number) => void;
  resetQuantities: () => void;

  cleanUpStore: () => void;
}

const defaultOrder = {} as Order;
const defaultOrderCatalog = {} as GetOrderDataResponse;

const defaultFormFields: TransactionForm = {
  fullName: "",
  emailAddress: "",
  checkGift: false,
  billToSelf: false,
  messageToRecipient: "",
  billingInfoName: "",
  billingInfoEmailAddress: "",
  billingInfoAddress: "",
};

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

  formFields: defaultFormFields,
  setFormFields: (fields) =>
    set((state) => ({
      formFields: {
        ...state.formFields,
        ...fields,
      },
    })),

  quantities: {},
  updateQuantity: (id, qty) =>
    set((state) => ({
      quantities: {
        ...state.quantities,
        [id]: qty,
      },
    })),
  resetQuantities: () => set({ quantities: {} }),

  cleanUpStore: () =>
    set({
      mode: "view",
      order: defaultOrder,
      orderCatalog: defaultOrderCatalog,
      formFields: defaultFormFields,
      quantities: {},
    }),
}));
