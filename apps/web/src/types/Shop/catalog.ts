export interface Catalog {
  id: number;
  payorId: number;
  name: string;
  description: string;
  bannerLink: string;
  supportEmail?: string;
  createdAt: string;
  createdBy: string;
  isActive: boolean;
  isDeleted: boolean;
  productCount: number;
  isUnlocked: boolean;
  trainingRequested: boolean;
  platform_fee_percentage: number;
  referral_fee_percentage: number;
}

export interface CatalogsData {
  catalogs: Catalog[];
  total: number;
}

export interface GetCatalogListParams {
  catalog_id?: number;
  payorId?: number;
  isActive?: boolean;
  locked?: boolean;
  name?: string;
  sortBy?: string;
  sortOrder?: string;
  memberExternalId: string;
  url_hostname_origin?: string | null;
}

export type CatalogStatus = "active" | "locked";

export type ProductPriceRange = "lt_1000" | "1000_5000" | "gte_5001";

export interface GetProductListParams {
  catalogId: number;
  memberExternalId?: string;
  sortBy?: string;
  sortOrder?: string;
  productId?: string;
  productName?: string;
  coveredCaseIds?: string;
  priceRange?: string;
}

export interface GetProductDetailsParams {
  catalogId: string;
  productId: string;
  memberExternalId?: string;
}

export interface BenefitsParams {
  id: string;
  description: string;
}
export interface ProductList {
  id: string;
  catalogId: string;
  bannerLink: string;
  imageUrl: string;
  name: string;
  description: string;
  unit_price: string;
  createdAt: string;
  createdBy: string;
  isActive: boolean;
  isDeleted: boolean;
  inReferralBag?: boolean;
  referralBagQuantity?: number; // currently does not reflect actualy value (after updating)
  benefits: BenefitsParams[];
  coveredCases: [];
}

export interface ProductListData {
  catalogProducts: ProductList[];
  total: number;
  page: number;
  limit: number;
}

export interface ProductDetailsData {
  catalogProduct: ProductList;
  total: number;
  page: number;
  limit: number;
}

export interface RequestTrainingParams {
  memberExternalId: string;
  catalogId: number;
}

export interface UnlockProductListParams {
  code: string;
  catalogId: number;
  memberExternalId: string;
}
