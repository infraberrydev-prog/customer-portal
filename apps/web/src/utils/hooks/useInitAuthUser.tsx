import { useEffect, useState } from "react";
import { AuthToken } from "../../types/User/users";
import { useQuery } from "@tanstack/react-query";
import { getUserProfile } from "../../services/auth";
import { getMemberKppProfile } from "../../services/kpp/members";
import { useAuthStore } from "../../stores/global/auth";
import { shallow } from "zustand/shallow";
//import { isEmpty } from "lodash";

export const useInitAuthUser = () => {
  const [userEmail, setUserEmail] = useState<null | string>(null);
  const [authToken, setAuthToken, setAuthUser, externalId, setExternalId, setUserKppProfile, setIsKppMember] =
    useAuthStore(
      (store) => [
        store.authToken,
        store.setAuthToken,
        store.setAuthUser,
        store.externalId,
        store.setExternalId,
        store.setUserKppProfile,
        store.setIsKppMember,
      ],
      shallow
    );

  const {
    data: respUserDetails,
    isFetching: fetchingUserProfile,
    refetch: refetchUserProfile,
  } = useQuery({
    queryKey: ["GET_USER_PROFILE", userEmail, authToken],
    queryFn: async () => {
      if (!userEmail) return null;
      const resp = await getUserProfile({ email: userEmail });
      return resp;
    },
    enabled: !!userEmail && !!authToken,
    refetchOnWindowFocus: false,
    retry: false,
  });

  const {
    data: respKonsultaProfile,
    isFetching: fetchingKppProfile,
    refetch: refetchKPPProfile,
  //  isError: errorKppProfile,
  } = useQuery({
    queryKey: ["GET_MEMBER_KPP_PROFILE", externalId],
    queryFn: async () => {
      if (!externalId) return null;
      const resp = await getMemberKppProfile({ memberExternalID: externalId });
      return resp;
    },
    enabled: !!externalId && !!authToken,
    refetchOnWindowFocus: false,
    retry: false,
  });

  useEffect(() => {
    if (!fetchingUserProfile && !fetchingKppProfile) {
      if (respUserDetails) {
        setAuthUser({ ...respUserDetails.data });
      }
      if (respKonsultaProfile) {
        setIsKppMember(true);
        setUserKppProfile({ ...respKonsultaProfile.konsulta });
      }
    }
  }, [
    respUserDetails,
    respKonsultaProfile,
    fetchingUserProfile,
    fetchingKppProfile
  ]);

  const handleFetchUser = ({
    email,
    id,
    token,
  }: {
    email: string;
    id: string;
    token?: AuthToken;
  }) => {
    setUserEmail(email);
    setExternalId(id);
    setAuthToken(token ? token : null);

    if (id && token) {
      refetchKPPProfile();
    }
  };

  const handleRefetchUserData = () => {
    refetchUserProfile();
    refetchKPPProfile();
  };
  const handleCleanUp = () => {};
  return {
    handleFetchUser,
    handleCleanUp,
    handleRefetchUserData,
  };
};
