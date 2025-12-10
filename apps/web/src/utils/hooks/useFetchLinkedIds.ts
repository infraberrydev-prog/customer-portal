import { useQuery } from "@tanstack/react-query";
import { getMemberLinkIdList } from "services/memberManagement";
import { isEmpty } from "lodash";
import { useMNDisplayError } from "./useMNDisplayError";
import { useAuthStore } from "stores/global/auth";
import { useMemberCardStore } from "pages/InApp/Home/EmployeeView/store";
import { otherCardsData, StackCards } from "pages/InApp/Home/EmployeeView/provider";
import { queryClient } from "routes/RouterQuery";

export const useFetchLinkedIds = () => {
  const { authUser } = useAuthStore();
  const { idCards, setIdCards } = useMemberCardStore();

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
      if (resp && resp.data) {
        const linkedIdCards: StackCards = {
          ...idCards,
          otherCards: otherCardsData(resp.data) || [],
        };
        setIdCards(linkedIdCards);
      }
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

export const useUpdateLinkedIds = () => {
  const { refetchMemberLinkedIdList, isFetchingMemberLinkedIdList } = useFetchLinkedIds();

  const updateLinkedIds = async () => {
    queryClient.invalidateQueries({
      queryKey: ["GET_MEMBER_LINK_ID_LIST"],
    });
    const result = await refetchMemberLinkedIdList();
    return result;
  };

  return { updateLinkedIds, isFetchingMemberLinkedIdList };
}