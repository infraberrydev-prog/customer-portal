import { doGet, doPut, getRequestHeaders } from "src/api/api";
import { CUSTOMER_API_URL } from "src/api/constants";
import {
  HistoryDetailParams,
  HistoryDetailResponse,
  ReferralHistoryParams,
  ReferralHistoryResponse,
  ReferralTransactionParams,
  ReferralTransactionResponse,
} from "types/Shop/history";

export type QUERY_KEY_TYPE = "getHistoryList";
export const QUERY_KEY: Record<QUERY_KEY_TYPE, string> = {
  getHistoryList: "getHistoryList",
};

export const getHistoryList = async ({
  params,
}: {
  params: ReferralHistoryParams;
}) => {
  const url = `${CUSTOMER_API_URL}/referral/history`;

  const headers = await getRequestHeaders(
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

  const apiData = response.data as ReferralHistoryResponse;
  return apiData;
};

export const getHistoryDetail = async ({
  params,
}: {
  params: HistoryDetailParams;
}): Promise<HistoryDetailResponse> => {
  const url = `${CUSTOMER_API_URL}/referral/transaction-detail`;

  const headers = await getRequestHeaders(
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

  const apiData = response.data as HistoryDetailResponse;
  return apiData;
};

export const cancelTransaction = async ({
  id,
}: {
  id: number;
}): Promise<{
  id: number;
  status_id: number;
  completed_at: string | null;
}> => {
  const url = `${CUSTOMER_API_URL}/referral-transactions/${id}/status`;

  const headers = await getRequestHeaders(
    true,
    "authUser",
    "authToken",
    CUSTOMER_API_URL
  );

  const response = await doPut({
    url,
    headers,
    data: { statusId: 3 },
  });

  const apiData = response.data;

  return {
    ...apiData,
  };
};

export const getTransactionDetail = async ({
  params,
}: {
  params: ReferralTransactionParams;
}): Promise<ReferralTransactionResponse> => {
  const url = `${CUSTOMER_API_URL}/referral-transactions/with-payments`;

  const headers = await getRequestHeaders(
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

  const apiData = response.data as ReferralTransactionResponse;
  return apiData;
};
