export interface Catalog {
  id: number;
  payorId: number;
  name: string;
  description: string;
  createdAt: string;
  createdBy: string;
  isActive: boolean;
  isDeleted: boolean;
  productCount: number;
  isUnlocked: boolean;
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
}

export type CatalogStatus = "active" | "locked";
