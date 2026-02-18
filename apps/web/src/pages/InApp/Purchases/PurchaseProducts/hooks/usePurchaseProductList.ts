import { useQuery } from "@tanstack/react-query";
import { getPurchasedProductsList, QUERY_KEY } from "services/purchases/purchase";

export const usePurchaseProductList = ({
  memberId,
  status,
}:{
  memberId: string;
  status: string;
}) => {

  return useQuery({
    queryKey: [QUERY_KEY.getPurchaseDetails, status],
    queryFn: () => getPurchasedProductsList({ 
      memberExternalId: memberId,
      status: status,
      page: 1,
      limit: 10,
    }),
    enabled: !!memberId && !!status,
    refetchOnWindowFocus: false,
  });
};
