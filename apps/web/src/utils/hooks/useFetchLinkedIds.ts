import { useQuery } from "@tanstack/react-query";
import { getMemberLinkIdList } from "services/memberManagement";
import { useLinkedIdStore } from "pages/InApp/Home/PayorView/store";
import { useMNDisplayError } from "./useMNDisplayError";

export const useFetchLinkedIds = (memberId?: string) => {
  const { setLinkedIds } = useLinkedIdStore();

  const {
    refetch: refetcMemberLinkedIdList,
    data: memberLinkedIdListData,
    isFetching: isFetchingMemberLinkedIdList,
    error: errorMemberLinkedIdList,
    isError: isErrorMemberLinkedIdList,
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
    error: errorMemberLinkedIdList,
    isError: isErrorMemberLinkedIdList,
  });

  return {
    refetcMemberLinkedIdList,
    memberLinkedIdListData,
    isFetchingMemberLinkedIdList,
    errorMemberLinkedIdList,
    isErrorMemberLinkedIdList,
  };
};