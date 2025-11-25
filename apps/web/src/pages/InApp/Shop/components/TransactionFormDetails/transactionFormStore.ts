import { GetOrderDataResponse, Order } from "types/Shop/order";
import { createWithEqualityFn } from "zustand/traditional";
import { TransactionForm } from "./form";
import { ReferralTransactionResponse } from "types/Shop/history";

export type TransactionMode = "edit" | "view" | "summary";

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

  paymentDetails?: ReferralTransactionResponse;
  setPaymentDetails: (data?: ReferralTransactionResponse) => void;

  quantities: Record<number, number>;
  updateQuantity: (id: number, qty: number, catalogId: number) => void;
  resetQuantities: () => void;
  totalQuantities: Record<number, number>;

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
  setOrderCatalog: (pOrderCatalog) =>
    set((state) => {
      const quantities: Record<number, number> = { ...state.quantities };
      const totalQuantities: Record<number, number> = {};

      pOrderCatalog.catalogs?.forEach((catalog) => {
        let total = 0;

        catalog.items.forEach((product) => {
          // Only set quantity if it's not already in state.quantities
          if (!(product.id in quantities)) {
            quantities[product.id] = product.quantity;
          }
          total += quantities[product.id];
        });

        totalQuantities[catalog.catalog_id] = total;
      });

      return {
        orderCatalog: pOrderCatalog,
        quantities,
        totalQuantities,
      };
    }),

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

  paymentDetails: undefined,
  setPaymentDetails: (data) => set({ paymentDetails: data }),

  quantities: {},
  totalQuantities: {},
  updateQuantity: (id, qty, catalogId) =>
    set((state) => {
      const newQuantities = {
        ...state.quantities,
        [id]: qty,
      };

      const catalog = state.orderCatalog.catalogs.find(
        (c) => c.catalog_id === catalogId
      );

      if (!catalog) return { quantities: newQuantities };

      const total = catalog.items.reduce((sum, item) => {
        const updatedQty = newQuantities[item.id] ?? 0;
        return sum + updatedQty;
      }, 0);

      return {
        quantities: newQuantities,
        totalQuantities: {
          ...state.totalQuantities,
          [catalogId]: total,
        },
      };
    }),

  resetQuantities: () =>
    set({
      quantities: {},
      totalQuantities: {},
    }),

  cleanUpStore: () =>
    set({
      mode: "view",
      order: defaultOrder,
      orderCatalog: defaultOrderCatalog,
      formFields: defaultFormFields,
      quantities: {},
      totalQuantities: {},
    }),
}));
