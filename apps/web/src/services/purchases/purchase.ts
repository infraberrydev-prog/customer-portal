import { doGet, getRequestHeaders } from "src/api/api";
import { CUSTOMER_API_URL } from "src/api/constants";

import {
  PurchaseDetailRequest,
  PurchaseDetailResponse,
} from "types/Purchases/purchase";

export type QUERY_KEY_TYPE = "getPurchaseDetails";
export const QUERY_KEY: Record<QUERY_KEY_TYPE, string> = {
  getPurchaseDetails: "getPurchaseDetails",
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
