import { doPost, getRequestHeaders } from "src/api/api";
import { CUSTOMER_API_URL } from "src/api/constants";
import { iApiResponse } from "types/Global/global";
import { ActivateProductData, ActivateProductParams } from "types/Purchases/product-activation";

export const activatePurchase = async ({
  params,
}: {
  params: ActivateProductParams;
}) => {
  const url = `${CUSTOMER_API_URL}/activate`;
 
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
  const apiData = response.data as iApiResponse<ActivateProductData>;
  return apiData;
};
