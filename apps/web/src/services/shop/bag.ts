import { doGet, doPost, doPut, getRequestHeaders } from "src/api/api";
import { CUSTOMER_API_URL } from "src/api/constants";
import {
  AddToBagParams,
  AddToBagResponse,
  RemoveBrandRequest,
  RemoveBrandResponse,
  UpdateProductQuantityParams,
  UpdateProductQuantityResponse,
  ViewBagResponse,
} from "types/Shop/bag";

export const getViewBag = async (params: {
  member_external_id: string;
  active_only?: boolean;
  catalog_id?: number;
}): Promise<ViewBagResponse> => {
  const url = new URL(
    `${CUSTOMER_API_URL}/referral-bags/view-bag/grouped-by-catalog`
  );

  url.searchParams.append("member_external_id", params.member_external_id);
  if (params.active_only !== undefined) {
    url.searchParams.append("active_only", String(params.active_only));
  }
  if (params.catalog_id !== undefined) {
    url.searchParams.append("catalog_id", String(params.catalog_id));
  }

  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doGet({ url: url.toString(), headers });

  return response.data as ViewBagResponse;
};

export const getViewBagProduct = async (params: {
  member_external_id: string;
  catalog_id: number;
  active_only?: boolean;
}): Promise<ViewBagResponse> => {
  const url = new URL(
    `${CUSTOMER_API_URL}/referral-bags/view-bag/by-catalog`
  );

  url.searchParams.append("member_external_id", params.member_external_id);
  if (params.active_only !== undefined) {
    url.searchParams.append("active_only", String(params.active_only));
  }
  if (params.catalog_id !== undefined) {
    url.searchParams.append("catalog_id", String(params.catalog_id));
  }

  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doGet({ url: url.toString(), headers });

  return response.data as ViewBagResponse;
};

export const removeBrandFromBag = async (
  payload: RemoveBrandRequest
): Promise<RemoveBrandResponse> => {
  const url = `${CUSTOMER_API_URL}/referral-bags/remove-catalog`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");

  const response = await doPut({ url, headers, data: payload });
  const data = response.data as RemoveBrandResponse;

  if ("success" in data && data.success) {
    return data;
  }

  const msg =
    "status" in data
      ? Array.isArray(data.status.message)
        ? data.status.message.join(", ")
        : data.status.message
      : data.message || "Failed to remove brand.";

  throw new Error(msg);
};

export const addToBag = async (
  params: AddToBagParams
): Promise<AddToBagResponse> => {
  const url = `${CUSTOMER_API_URL}/referral-bags/add-to-bag`;

  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({ url: url, headers, data: { ...params } });

  return response.data as AddToBagResponse;
};

export const updateProductQuantity = async (
  payload: UpdateProductQuantityParams
): Promise<UpdateProductQuantityResponse> => {
  const url = `${CUSTOMER_API_URL}/referral-bags/update-quantity`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPut({ url, headers, data: payload });

  return response.data as UpdateProductQuantityResponse;
};