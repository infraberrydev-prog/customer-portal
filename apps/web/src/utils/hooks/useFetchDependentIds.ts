import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "stores/global/auth";
import { getMemberDependents } from "services/kpp/members";
import { useMNDisplayError } from "./useMNDisplayError";
import { useMemberCardStore } from "pages/InApp/Home/EmployeeView/store";
import { mediflexCardDependentData, payorCardsDependentData, StackCards } from "pages/InApp/Home/EmployeeView/provider";

export const useFetchDependentIds = () => {
  const { authUser, isPrincipalAccount } = useAuthStore();
  const { idCards, setIdCards } = useMemberCardStore();

  const { 
    refetch: refetchDependentIds,
    data: dependentIds,
    isFetching: fetchingDependentIds,
    error: errorDependnetIds,
    isError: isErrorDependentIds,
    // isLoading: isLoadingDependents, 
  } = useQuery({
    queryKey: ["GET_MEMBER_DEPENDENTS", authUser?.profile?.id],
    queryFn: async () => {
      const response = await getMemberDependents({
        principalExternalId: authUser?.profile?.id ?? "",
      });
      if (response) {
        const memberCardDependentsData = {
          mediflexCard: mediflexCardDependentData(response.mediflexId) ?? [],
          payorCard: payorCardsDependentData(response.payorId) ?? [],
        };
        const linkedIdCards: StackCards = {
          ...idCards,
          dependentCards: memberCardDependentsData || [],
        };
        setIdCards(linkedIdCards);
        return response;
      }
    },
    enabled: isPrincipalAccount,
    retry: 1,
  });
  
  useMNDisplayError({
    error: errorDependnetIds,
    isError: isErrorDependentIds,
  });

  return {
    refetchDependentIds,
    dependentIds,
    fetchingDependentIds,
    errorDependnetIds,
    isErrorDependentIds,
  };
};