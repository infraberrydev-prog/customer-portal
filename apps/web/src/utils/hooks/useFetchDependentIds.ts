import { useQuery } from "@tanstack/react-query";
import { useMNDisplayError } from "./useMNDisplayError";
import { useAuthStore } from "stores/global/auth";
import { getMemberDependents } from "services/kpp/members";

export const useFetchDependentIds = () => {
  const { authUser, isDependentAccount } = useAuthStore();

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
      // setDependents(response);
      return response;
    },
    enabled: !isDependentAccount,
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