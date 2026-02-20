import { doGet, doPost, getRequestHeaders } from "src/api/api";
import { CUSTOMER_API_URL } from "src/api/constants";
import { iApiResponse } from "types/Global/global";

import {
  GetPurchaseProductListParams,
  PurchaseDetailRequest,
  PurchaseDetailResponse,
  PurchaseProductListData,
} from "types/Purchases/purchase";

export type QUERY_KEY_TYPE = "getPurchaseDetails" | "getProductCodeValidity";
export const QUERY_KEY: Record<QUERY_KEY_TYPE, string> = {
  getPurchaseDetails: "getPurchaseDetails",
  getProductCodeValidity: "getProductCodeValidity",
};

export const getPurchaseDetails = async (params: PurchaseDetailRequest) => {
  const url = `${CUSTOMER_API_URL}/purchases/id/${params.purchaseId}`;

  const headers = await getRequestHeaders(
    true,
    "authUser",
    "authToken",
    CUSTOMER_API_URL
  );

  const response = await doGet({
    url,
    headers,
  });

  const apiData = response.data as PurchaseDetailResponse;
  return apiData;
};

export const validProductCode = async ({
  productCode,
}:{
  productCode: string;
}) => {
  const url = `${CUSTOMER_API_URL}/purchases/validate`;
 
  const headers = await getRequestHeaders(
    true,
    "authUser",
    "authToken",
    CUSTOMER_API_URL
  );
  const response = await doPost({
    url: url,
    headers,
    data: { productCode },
  });
  const apiData = response.data as iApiResponse;
  return apiData;
};


export const getPurchasedProductsList = async (
  params?: GetPurchaseProductListParams
): Promise<iApiResponse<PurchaseProductListData[]>> => {
  const url = new URL(`${CUSTOMER_API_URL}/purchases`);

  const headers = await getRequestHeaders(
    true,
    "authUser",
    "authToken",
    CUSTOMER_API_URL
  );

  const response = await doGet({ 
    url: url.toString(), 
    headers, 
    params: { ...params } 
  });

  return response.data as iApiResponse<PurchaseProductListData[]>;
};