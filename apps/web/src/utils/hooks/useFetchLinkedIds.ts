import { useQuery } from "@tanstack/react-query";
import { getMemberLinkIdList } from "services/memberManagement";
import { isEmpty } from "lodash";
import { useMNDisplayError } from "./useMNDisplayError";
import { useAuthStore } from "stores/global/auth";

export const useFetchLinkedIds = () => {
  const { authUser } = useAuthStore();

  const {
    refetch: refetchMemberLinkedIdList,
    data: memberLinkedIdListData,
    isFetching: isFetchingMemberLinkedIdList,
    error: errorMemberLinkedIdList,
    isError: isErrorMemberLinkedIdList,
  } = useQuery({
    queryKey: ["GET_MEMBER_LINK_ID_LIST"],
    queryFn: async () => {
      const authExternalId =
        authUser && !isEmpty(authUser) ? authUser.profile.id : "";
      const resp = await getMemberLinkIdList({
        memberExternalId: authExternalId || "",
        pageNumber: 1,
        displayPerPage: 10,
      });
      return resp;
    },
    enabled: !isEmpty(authUser),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  useMNDisplayError({
    error: errorMemberLinkedIdList,
    isError: isErrorMemberLinkedIdList,
  });

  return {
    refetchMemberLinkedIdList,
    memberLinkedIdListData,
    isFetchingMemberLinkedIdList,
    errorMemberLinkedIdList,
    isErrorMemberLinkedIdList,
  };
};