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

export interface GetOrderDataParams {
  member_external_id: string;
  catalog_id: number;
  active_only?: boolean;
}

export interface OrderItem {
  id: number;
  code: string;
  catalog_product_id: number;
  quantity: number;
  is_gift: number;
  created_at: string;
  created_by: string;
  unit_price: number;
  gross_amount: number;
  product_name: string;
  product_image_url: string;
}

export interface OrderCatalog {
  catalog_id: number;
  catalog_name: string;
  items: OrderItem[];
  total_items: number;
  total_quantity: number;
  total_amount: number;
  refNo?: number;
}

export interface GetOrderDataResponse {
  member_external_id: string;
  catalogs: OrderCatalog[];
  total_catalogs: number;
  total_items: number;
  total_quantity: number;
  total_amount: number;
  last_updated: string;
}

export interface CreateOrderRequest {
  memberExternalId: string;
  statusId: number;
  orderTypeId: number;
  catalogId: number;
  isGift: boolean;
  message: string | null;
  recipientEmail: string;
  recipientName: string;
  recipientFullAddress: string;
  billingName: string;
  billingEmail: string;
  billingFullAddress: string;
  createdBy: string;
}

export interface CreateOrderResponse {
  id: number;
  reference_number: string;
  status_id: number;
  products: unknown[];
  sbc_qr_response: {
    responseCode: string;
    responseMessage: string;
    qrString: string;
  };
}
