import { Product } from "./product";

export interface Order {
  refNo: number;
  // TODO: Create status types
  status: string;
  // TODO: Create order types
  type: number;
  timer: number;
  dateCompleted?: string;
  dateCancelled?: string;
  brand: string;
  products: Product[];
  total: string;
  recipientName: string;
  recipientEmail: string;
  messageToRecipient?: string;
  billingInfoName: string;
  billingInfoAddress: string;
}
