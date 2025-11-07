export interface BagItem {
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
}

export interface CatalogGroup {
  catalog_id: number;
  catalog_name: string;
  items: BagItem[];
  total_items: number;
  total_quantity: number;
  total_amount: number;
}

export interface ViewBagResponse {
  member_external_id: string;
  catalogs: CatalogGroup[];
  total_catalogs: number;
  total_items: number;
  total_quantity: number;
  total_amount: number;
  last_updated: string;
}

export interface BagItemsChkBox {
  selectAll?: boolean;
  [key: string]: boolean | undefined;
}

export interface RemoveBrandRequest {
  memberExternalId: string;
  catalogIds: number[];
  deletedBy: string;
}

export type RemoveBrandResponse =
  | { success: boolean; message: string }
  | {
      status: {
        success: boolean;
        message: string[] | string;
      };
      error?: {
        code?: number;
        type?: string;
        path?: string;
        timestamp?: string;
        error?: string;
        statusCode?: number;
      };
    };
