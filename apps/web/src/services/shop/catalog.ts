import { doGet, getRequestHeaders } from "src/api/api";
import { CUSTOMER_API_URL } from "src/api/constants";
import { iApiResponse } from "types/Global/global";
import { CatalogsData, GetCatalogListParams, GetProductDetailsParams, GetProductListParams, ProductListData } from "types/Shop/catalog";

export const getCatalogList = async (
  params?: GetCatalogListParams
): Promise<iApiResponse<CatalogsData>> => {
  const url = new URL(`${CUSTOMER_API_URL}/catalogs-v2`);

  Object.entries(params || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      url.searchParams.append(key, String(value));
    }
  });

  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doGet({ url: url.toString(), headers });

  return response.data as iApiResponse<CatalogsData>;
};

export const getProductList = async ({
  params,
}: {
  params?: GetProductListParams
}) => {
  const url = new URL(`${CUSTOMER_API_URL}/catalogs/${params?.catalogId}/products`);

  Object.entries(params || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      url.searchParams.append(key, String(value));
    }
  });

  const headers = await getRequestHeaders(true, "authUser", "authToken");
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
  params?: GetProductDetailsParams,
}) => {
  const url = new URL(`${CUSTOMER_API_URL}/catalogs/${params?.catalogId}/products`);

  Object.entries(params || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      url.searchParams.append(key, String(value));
    }
  });

  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doGet({
    url: url.toString(),
    headers,
  });
  const apiData = response.data as iApiResponse<ProductListData>;
  return apiData;
};