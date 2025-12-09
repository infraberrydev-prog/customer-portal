export interface OrderProduct {
  imageUrl: string;
  name: string;
  amount: number;
  quantity: number;
  totalPrice: number;
}

export interface Order {
  transactionID: number;
  referenceNumber: string;
  status: string;
  orderType: string;
  dateCancelled: string | null;
  dateCompleted: string | null;
  catalog: string;
  productList: OrderProduct[];
  totalNumberOfProducts: number;
  totalPrice: number;
  recipientName: string;
  recipientEmail: string;
  messageToRecipient: string;
  recipientAddress: string;
  isGift: boolean;
  billingName: string;
  billingEmail: string;
  billingAddress: string;
  billingTin?: string;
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
  billingTin?: string;
}

export interface CreateOrderResponse {
  id: number;
  reference_number: string;
  status_id: number;
  products: unknown[];
  // 📝 sbc_qr_response: Unused, but kept here in case it’s needed in the future, since the BE includes it in the response payload.
  sbc_qr_response: {
    responseCode: string;
    responseMessage: string;
    qrString: string;
  };
}

export type DisplayProduct = {
  id: number;
  name: string;
  imageUrl: string;
  unitPrice: number;
  quantity: number;
};

export interface GetPaymentStatusParams {
  referenceNumber: string;
}

export interface GetPaymentStatusResponse {
  payment_status: string;
}

export interface RedeemVoucherParams {
  code: string;
  catalogId: number;
  apiKey: string;
}

export interface RedeemVoucherResponse {
  message: string;
  code: number;
}
