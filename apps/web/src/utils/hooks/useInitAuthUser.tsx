import { useEffect, useState } from "react";
import { AuthToken } from "../../types/User/users";
import { useQuery } from "@tanstack/react-query";
import { getUserProfile } from "../../services/auth";
import { getMemberKppProfile } from "../../services/kpp/members";
import { useAuthStore } from "../../stores/global/auth";
import { shallow } from "zustand/shallow";
import { isEmpty } from "lodash";

export const useInitAuthUser = () => {
  const [userEmail, setUserEmail] = useState<null | string>(null);
  const [authUser, authToken, setAuthToken, setAuthUser, setUserKppProfile] =
    useAuthStore(
      (store) => [
        store.authUser,
        store.authToken,
        store.setAuthToken,
        store.setAuthUser,
        store.setUserKppProfile,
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
      const authUserEmail =
        authUser && !isEmpty(authUser)
          ? authUser.employmentInformation.workEmailAddress
          : userEmail;
      if (!authUserEmail) return null;
      const resp = await getUserProfile({ email: authUserEmail });
      return resp;
    },
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const {
    data: respKonsultaProfile,
    isFetching: fetchingKppProfile,
    refetch: refetchKPPProfile,
  } = useQuery({
    queryKey: ["GET_MEMBER_KPP_PROFILE", respUserDetails],
    queryFn: async () => {
      if (!respUserDetails) return null;
      const resp = await getMemberKppProfile({
        memberExternalID: respUserDetails.data.profile.id,
      });
      return resp;
    },
    enabled: !!authToken,
    refetchOnWindowFocus: false,
    retry: 1,
  });

  useEffect(() => {
    if (!fetchingUserProfile) {
      if (respUserDetails) {
        setAuthUser({ ...respUserDetails.data });
      }
    }
    //if (!fetchingKppProfile) {
      if (respKonsultaProfile) {
        setUserKppProfile({ ...respKonsultaProfile.konsulta });
      }
    //}
    if (respUserDetails) {
      refetchKPPProfile();
    }
  }, [
    respUserDetails,
    respKonsultaProfile,
    fetchingUserProfile,
    fetchingKppProfile,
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
