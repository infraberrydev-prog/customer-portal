import { useQuery } from "@tanstack/react-query";
import { getPurchaseDetails, QUERY_KEY } from "services/purchases/purchase";

export const usePurchaseDetails = (pPurchasedId: string) => {
  const purchaseId = parseInt(pPurchasedId ?? "", 10);

  return useQuery({
    queryKey: [QUERY_KEY.getPurchaseDetails, purchaseId],
    queryFn: () => getPurchaseDetails({ purchaseId: purchaseId }),
    enabled: !!purchaseId,
    refetchOnWindowFocus: false,
  });
};
