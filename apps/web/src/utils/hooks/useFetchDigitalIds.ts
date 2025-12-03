import { useQuery } from "@tanstack/react-query";
import { useMNDisplayError } from "./useMNDisplayError";
import { useAuthStore } from "stores/global/auth";
import { isEmpty } from "lodash";
import { getDigitalId } from "services/auth";

export const useFetchDigitalIds = () => {
  const { authUser, setAuthMultiplePolicy } = useAuthStore();

  const {
    refetch: refetchUserProfile,
    data: resDigitalId,
    isFetching: fetchingUserProfile,
    error: errorUserId,
    isError: isErrorUserId,
  } = useQuery({
    queryKey: ["GET_USER_ID"],
    queryFn: async () => {
      const authExternalId =
        authUser && !isEmpty(authUser) ? authUser.profile.id : "";
      if (!authExternalId) return null;
      const resp = await getDigitalId({ externalId: authExternalId });
      if (resp && resp.data) {
        setAuthMultiplePolicy([{ ...resp.data }]);
      }
      return resp.data;
    },
    refetchOnWindowFocus: false,
    retry: 1,
  });
  
  useMNDisplayError({
    error: errorUserId,
    isError: isErrorUserId,
  });

  return {
    refetchUserProfile,
    resDigitalId,
    fetchingUserProfile,
    errorUserId,
    isErrorUserId,
  };
};