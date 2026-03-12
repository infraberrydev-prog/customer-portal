import { BenefitsParams } from "types/Shop/catalog";

export interface BasePurchaseDetail {
  imageUrl: string;
  productName: string;
  status: string;
  fullName: string;
  dateOfBirth: string;
  purchaseDate: string;
  repCode: string;
  benefits: BenefitsParams[];
}

export interface SubscriptionDetail extends BasePurchaseDetail {
  cardNumber: string;
  productCode: string;
  coverageStartDate: string;
  coverageEndDate: string;
}

export interface VoucherDetail extends BasePurchaseDetail {
  voucherCode: string;
  expiry: string;
}

export interface PurchaseDetailRequest {
  purchaseId: number;
}

export interface PurchaseDetailResponse
  extends SubscriptionDetail,
    VoucherDetail {}

export interface GetPurchaseProductListParams {
  memberExternalId: string;
  status?: string;
  page?: number;
  limit?: number;
}

export interface PurchaseProductListData {
  purchaseId: number;
  productName: string;
  productImg: string;
  catalogName: string;
  purchaseDate: string;
  status: string;
  expiryDate: string;
  isNew: boolean;
  viewedAt: string;
}

export interface CanReferData {
  isExists: boolean;
  canRefer: boolean;
}