import { Order } from "./order";

export interface HistoryData {
  refNo: number;
  brand: string;
  recipientName: string;
  recipientEmail: string;
  // TODO: Create status types
  status: string;
  total: string;
  // TODO: Create order types
  orderType: number;
}

export interface ReferralHistoryParams {
  memberExternalId: string;
  search?: string;
  urlHostnameOrigin?: string | null;
}

export interface ReferralHistoryItem {
  referenceNumber: string;
  status: string;
  catalog: string;
  recipientName: string;
  recipientEmail: string;
  total: number;
  isGift: boolean;
}

export interface ReferralHistoryResponse {
  success: boolean;
  data: ReferralHistoryItem[];
}

export interface HistoryDetailParams {
  referenceNumber: string;
}

export interface HistoryDetailResponse {
  success: boolean;
  data: Order;
}

export interface ReferralTransactionParams {
  transactionId?: number;
  memberExternalId?: string;
  referenceNumber: string;
}

export interface ReferralTransactionResponse {
  data: ReferralTransactionItem[];
  total: number;
}

export interface ReferralTransactionItem {
  id: number;
  reference_number: string;
  member_external_id: string;
  status_id: number;
  status: string;
  created_at: string;
  payments: ReferralTransactionPayment[];
}

export interface ReferralTransactionPayment {
  id: number;
  amount: number;
  payment_status: string;
  qrcode: string;
  ref_req_no: string;
  cust_ref_no: string;
  merchant_ref_no: string;
  merchant_status: string;
  created_at: string;
}

export interface CancelTransactionResponse {
  id: number;
  status_id: number;
  completed_at: string | null;
}
