import { doGet, getRequestHeaders } from "src/api/api";
import { iApiResponse } from "types/Global/global";
import { CatalogsData, iGetCatalogListParams } from "types/Shop/catalog";

const CUSTOMER_API_URL = import.meta.env.VITE_CUSTOMER_API_URL;

export const getCatalogList = async (
  params?: iGetCatalogListParams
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
