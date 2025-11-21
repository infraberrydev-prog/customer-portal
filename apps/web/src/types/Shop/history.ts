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
