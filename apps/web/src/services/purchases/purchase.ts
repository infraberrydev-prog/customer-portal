import { doGet, getRequestHeaders } from "src/api/api";
import { CUSTOMER_API_URL, USER_API_URL } from "src/api/constants";
import { iApiResponse } from "types/Global/global";
import {
  CanReferData,
  GetPurchaseProductListParams,
  PurchaseDetailRequest,
  PurchaseDetailResponse,
  PurchaseProductListData,
} from "types/Purchases/purchase";

export type QUERY_KEY_TYPE = "getPurchaseDetails" | "getPurchaseList" | "getProductCodeValidity";
export const QUERY_KEY: Record<QUERY_KEY_TYPE, string> = {
  getPurchaseDetails: "getPurchaseDetails",
  getPurchaseList: "getPurchaseList",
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

export const getCanRefer = async (memberExternalId: string) => {
  const url = new URL(`${USER_API_URL}/users/can-refer/${memberExternalId}`);

  const headers = await getRequestHeaders(
    true,
    "authUser",
    "authToken",
  );

  const response = await doGet({ 
    url: url.toString(), 
    headers,
  });

  return response.data as iApiResponse<CanReferData>;
};
