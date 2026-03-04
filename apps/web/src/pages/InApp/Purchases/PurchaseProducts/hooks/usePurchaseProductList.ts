import { useQuery } from "@tanstack/react-query";
import { getPurchasedProductsList, QUERY_KEY } from "services/purchases/purchase";

export const usePurchaseProductList = ({
  memberId,
  status,
  page,
  displayPerPage,
}:{
  memberId: string;
  status: string;
  page: number;
  displayPerPage: number;
}) => {  
  const { 
    data: purchaseListData, 
    isFetching: isFetchingPurchaseList,
    refetch: refetchPurchaseList,
  } = useQuery({
    queryKey: [
      QUERY_KEY.getPurchaseDetails, 
      memberId,
      status,
      page,
    ],
    queryFn: () => getPurchasedProductsList({ 
      memberExternalId: memberId,
      status: status,
      page: page,
      limit: displayPerPage,
    }),
    enabled: !!memberId && !!status,
    refetchOnWindowFocus: false,
    refetchOnMount: false
  });

  return {
    purchaseListData, 
    isFetchingPurchaseList,
    refetchPurchaseList,
  }
};
