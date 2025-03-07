import { useEffect, useState } from "react";
import { AuthToken } from "../../types/User/users";
import { useQuery } from "@tanstack/react-query";
import { getUserProfile } from "../../services/auth";
import { useAuthStore } from "../../stores/global/auth";
import { shallow } from "zustand/shallow";
import { isEmpty } from "lodash";
import { getMemberKppProfile } from "../../services/kpp/members";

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
      const emailParams = userEmail
        ? userEmail
        : authUser && authToken
        ? authUser?.profile.personal.email
          ? authUser?.profile.personal.email
          : authUser?.employmentInformation.workEmailAddress
        : "";
      if (isEmpty(emailParams)) return null;

      const resp = await getUserProfile({ email: emailParams });
      return resp;
    },
    refetchOnWindowFocus: false,
    retry: false,
  });

  const {
    data: respKonsultaProfile,
    isFetching: fetchingKppProfile,
    refetch: refetchKPPProfile,
    isError: errorKppProfile,
  } = useQuery({
    queryKey: ["GET_MEMBER_KPP_PROFILE", userEmail, authToken],
    queryFn: async () => {
      const emailParams = userEmail
        ? userEmail
        : authUser && authToken
        ? authUser?.profile.personal.email
          ? authUser?.profile.personal.email
          : authUser?.employmentInformation.workEmailAddress
        : "";
      if (isEmpty(emailParams)) return null;

      const resp = await getMemberKppProfile({ email: emailParams });
      return resp;
    },
    refetchOnWindowFocus: false,
    retry: false,
  });

  useEffect(() => {
    if (!fetchingUserProfile && !fetchingKppProfile) {
      if (respUserDetails) {
        setAuthUser({ ...respUserDetails.data });
      }

      if (respKonsultaProfile) {
        setUserKppProfile(respKonsultaProfile.konsulta);
      }
    }
  }, [
    respUserDetails,
    respKonsultaProfile,
    fetchingUserProfile,
    fetchingKppProfile,
  ]);

  useEffect(() => {
    if (errorKppProfile) {
      setUserKppProfile(null);
    }
  }, [errorKppProfile]);

  const handleFetchUser = ({
    email,
    token,
  }: {
    email: string;
    token?: AuthToken;
  }) => {
    setUserEmail(email);
    setAuthToken(token ? token : null);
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
