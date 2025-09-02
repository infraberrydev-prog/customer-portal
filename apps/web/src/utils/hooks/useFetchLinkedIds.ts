import { useQuery } from "@tanstack/react-query";
import { getMemberLinkIdList } from "services/memberManagement";
import { useLinkedIdStore } from "pages/InApp/Home/PayorView/store";
import { useMNDisplayError } from "./useMNDisplayError";

export const useFetchLinkedIds = (memberId?: string) => {
  const { setLinkedIds } = useLinkedIdStore();

  const {
    refetch: refetchIdList,
    data: idListData,
    isFetching: isFetchingIdList,
    error: errorIdList,
    isError: isErrorIdList,
  } = useQuery({
    queryKey: ["GET_MEMBER_LINK_ID_LIST", memberId],
    queryFn: async () => {
      const resp = await getMemberLinkIdList({
        memberExternalId: memberId || "",
        pageNumber: 1,
        displayPerPage: 10,
      });
      if (resp) {
        setLinkedIds(resp.data);
      }
      return resp;
    },
    enabled: false,
    refetchOnWindowFocus: false,
    retry: 1,
  });

  useMNDisplayError({
    error: errorIdList,
    isError: isErrorIdList,
  });

  return {
    refetchIdList,
    idListData,
    isFetchingIdList,
    errorIdList,
    isErrorIdList,
  };
};