import {
  CreateOrderRequest,
  CreateOrderResponse,
  GetOrderDataParams,
  GetOrderDataResponse,
  GetPaymentStatusParams,
  GetPaymentStatusResponse,
  RedeemVoucherParams,
  RedeemVoucherResponse,
} from "types/Shop/order";
// import { getHistoryList } from "./history";
import { CUSTOMER_API_URL } from "src/api/constants";
import { doDelete, doGet, doPost, getRequestHeaders } from "src/api/api";
import { AxiosRequestHeaders } from "axios";

export type QUERY_KEY_TYPE = "getOrderData" | "getPaymentStatus";
export const QUERY_KEY: Record<QUERY_KEY_TYPE, string> = {
  getOrderData: "getOrderData",
  getPaymentStatus: "getPaymentStatus",
};

export const getOrderData = async (
  params: GetOrderDataParams
): Promise<GetOrderDataResponse> => {
  const url = `${CUSTOMER_API_URL}/referral-bags/view-bag/by-catalog`;

  const headers: AxiosRequestHeaders = await getRequestHeaders(
    true,
    "authUser",
    "authToken",
    CUSTOMER_API_URL
  );

  const response = await doGet({
    url,
    headers,
    params: { ...params },
  });

  const data = response.data as GetOrderDataResponse;
  const mappedData: GetOrderDataResponse = {
    ...data,
    catalogs: data.catalogs.map((order) => ({
      ...order,
      refNo: order.catalog_id,
    })),
  };

  return mappedData;
};

export const deleteOrder = async ({
  id,
  deletedBy,
}: {
  id: number | string;
  deletedBy: string;
}) => {
  const data = {
    deletedBy,
  };

  const url = `${CUSTOMER_API_URL}/referral-bags/${id}`;
  const headers = await getRequestHeaders(
    true,
    "authUser",
    "authToken",
    CUSTOMER_API_URL
  );

  const response = await doDelete({ url, headers, data });

  const respData = response.data;

  return respData as {
    success: boolean;
    message: string;
  };
};

export const createOrder = async (payload: CreateOrderRequest) => {
  const data = { ...payload };
  const url = `${CUSTOMER_API_URL}/referral-transactions/from-bag`;

  const headers = await getRequestHeaders(
    true,
    "authUser",
    "authToken",
    CUSTOMER_API_URL
  );
  const response = await doPost({ url, headers, data });

  const respData = response.data;
  const normalized = respData && respData.data ? respData.data : respData;
  return normalized as CreateOrderResponse;
};

export const getPaymentStatus = async (params: GetPaymentStatusParams) => {
  const url = `${CUSTOMER_API_URL}/referral-transactions/payment-status`;

  const headers = await getRequestHeaders(
    true,
    "authUser",
    "authToken",
    CUSTOMER_API_URL
  );
  const response = await doGet({ url, headers, params: { ...params } });

  return response.data as GetPaymentStatusResponse;
};

export const redeemVoucher = async (payload: RedeemVoucherParams) => {
  const { apiKey, ...data } = payload;
  const url = `${CUSTOMER_API_URL}/vouchers/redemption`;

  const headers = await getRequestHeaders();
  headers["x-api-key"] = apiKey;

  const response = await doPost({ url, headers, data });

  return response.data as RedeemVoucherResponse;
};
