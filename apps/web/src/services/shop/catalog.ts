import { doGet, doPost, getRequestHeaders } from "src/api/api";
import { CUSTOMER_API_URL } from "src/api/constants";
import { iApiResponse } from "types/Global/global";
import {
  CatalogsData,
  GetCatalogListParams,
  GetProductDetailsParams,
  GetProductListParams,
  ProductDetailsData,
  ProductListData,
  RequestTrainingParams,
  UnlockProductListParams,
} from "types/Shop/catalog";

export const getCatalogList = async (
  params?: GetCatalogListParams
): Promise<iApiResponse<CatalogsData>> => {
<<<<<<< HEAD
  const url = new URL(`${CUSTOMER_API_URL}/catalogs-v2`);

  Object.entries(params || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      url.searchParams.append(key, String(value));
    }
  });

  const headers = await getRequestHeaders(
    true,
    "authUser",
    "authToken",
    CUSTOMER_API_URL
  );
  const response = await doGet({ url: url.toString(), headers });
=======
  const url = `${CUSTOMER_API_URL}/catalogs-v2`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");

  const response = await doGet({
    url,
    headers,
    params: { ...params },
  });
>>>>>>> beb1b459 (PHILG-6781 | Integrate dashboard and adjust getCatalogList service for better readability)

  return response.data as iApiResponse<CatalogsData>;
};

export const getProductList = async ({
  params,
}: {
  params: GetProductListParams;
}) => {
  const url = new URL(
    `${CUSTOMER_API_URL}/catalogs/${params?.catalogId}/products`
  );

  Object.entries(params || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      url.searchParams.append(key, String(value));
    }
  });

  const headers = await getRequestHeaders(
    true,
    "authUser",
    "authToken",
    CUSTOMER_API_URL
  );
  const response = await doGet({
    url: url.toString(),
    headers,
  });
  const apiData = response.data as iApiResponse<ProductListData>;
  return apiData;
};

export const getProductDetails = async ({
  params,
}: {
  params: GetProductDetailsParams;
}) => {
  const { catalogId, productId } = params;
  const url = new URL(
    `${CUSTOMER_API_URL}/catalogs/${catalogId}/products/${productId}`
  );

  Object.entries(params || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      url.searchParams.append(key, String(value));
    }
  });

  const headers = await getRequestHeaders(
    true,
    "authUser",
    "authToken",
    CUSTOMER_API_URL
  );
  const response = await doGet({ url: url.toString(), headers });
  const apiData = response.data as iApiResponse<ProductDetailsData>;
  return apiData;
};

export const requestTraining = async ({
  params,
}: {
  params: RequestTrainingParams;
}) => {
  const url = `${CUSTOMER_API_URL}/members/training/request`;

  const headers = await getRequestHeaders(
    true,
    "authUser",
    "authToken",
    CUSTOMER_API_URL
  );
  const response = await doGet({
    url: url,
    headers,
    params: { ...params },
  });
  const apiData = response.data as iApiResponse;
  return apiData;
};

export const unlockProductList = async ({
  params,
}: {
  params: UnlockProductListParams;
}) => {
  const url = `${CUSTOMER_API_URL}/members/unlock-catalog`;

  const headers = await getRequestHeaders(
    true,
    "authUser",
    "authToken",
    CUSTOMER_API_URL
  );
  const response = await doPost({
    url: url,
    headers,
    data: { ...params },
  });
  const apiData = response.data as iApiResponse;
  return apiData;
};
