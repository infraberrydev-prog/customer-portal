import { doPost, getRequestHeaders } from "src/api/api";
import { CUSTOMER_API_URL } from "src/api/constants";
import { iApiResponse } from "types/Global/global";
import { ALL_DASHBOARD_IDS } from "types/Shop/dashboard";

export type QUERY_KEY_TYPE = "getDashboardUrls";
export const QUERY_KEY: Record<QUERY_KEY_TYPE, string> = {
  getDashboardUrls: "getDashboardUrls",
};

export const getDashboardUrls = async (
  referrerCode: string,
  defaultCatalog: string
): Promise<{ embedUrls: string[]; expiresAt: Date } | null> => {
  const url = `${CUSTOMER_API_URL}/dashboards/generate`;
  const headers = await getRequestHeaders(
    true,
    "authUser",
    "authToken",
    CUSTOMER_API_URL
  );

  const data = {
    dashboardIds: ALL_DASHBOARD_IDS,
    permissions: ["export"],
    filters: [
      {
        table: "referral_items",
        column: "referrer_code",
        datatype: "text",
        members: [referrerCode],
      },
      {
        table: "referral_items",
        column: "brand_name",
        datatype: "text",
        members: [defaultCatalog],
      },
    ],
  };

  const response = await doPost({ url, headers, data });
  const respData = response.data as iApiResponse<{
    wat: string;
    embedUrls: { dashboardUrl: string; embedUrl: string }[];
    expires_at: Date;
  }>;

  if (respData?.status?.success && respData?.data?.embedUrls) {
    return {
      embedUrls: respData.data.embedUrls.map((item) => item.embedUrl),
      expiresAt: new Date(respData.data.expires_at),
    };
  }
  return null;
};
