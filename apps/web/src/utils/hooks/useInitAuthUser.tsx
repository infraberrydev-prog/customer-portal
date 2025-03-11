import { useEffect, useState } from "react";
import { AuthToken } from "../../types/User/users";
import { useQuery } from "@tanstack/react-query";
import { getUserProfile } from "../../services/auth";
import { useAuthStore } from "../../stores/global/auth";
import { shallow } from "zustand/shallow";
//import { isEmpty } from "lodash";
import { getMemberKppProfile } from "../../services/kpp/members";

export const useInitAuthUser = () => {
  const [userEmail, setUserEmail] = useState<null | string>(null);
  const [userId, setUserId] = useState<null | string>(null);
  const [authToken, setAuthToken, setAuthUser, setIsKppMember] =
    useAuthStore(
      (store) => [
        store.authToken,
        store.setAuthToken,
        store.setAuthUser,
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
  console.log("userId:", userId);
  console.log("authToken:", authToken);

  useEffect(() => {
    if (respUserDetails?.data?.profile?.id) {
      setUserId(respUserDetails.data.profile.id);
    }
  }, [respUserDetails]);

  const {
    data: respKonsultaProfile,
    isFetching: fetchingKppProfile,
    refetch: refetchKPPProfile,
    isError: errorKppProfile,
  } = useQuery({
    queryKey: ["GET_MEMBER_KPP_PROFILE", userId, authToken],
    queryFn: async () => {
      if (!userId) return null;
      try {
        const resp = await getMemberKppProfile({ memberExternalID: userId });
        if (resp) {
          setIsKppMember(true);
        } else {
          setIsKppMember(false);
        }
        return resp;
      } catch (err) {
        console.error("API Error fetching: ", err);
        throw err;
      }
      
    },
    enabled: !!userId && !!authToken,
    refetchOnWindowFocus: false,
    retry: false,
  });

  useEffect(() => {
    console.log("Fetching KPP profile with:", { userId, authToken });
    if (userId && authToken) {
      refetchKPPProfile();
    }
  }, [userId, authToken]);

  useEffect(() => {
    if (!fetchingUserProfile && !fetchingKppProfile) {
      if (respUserDetails) {
        setAuthUser({ ...respUserDetails.data });
      }
    }
    if (errorKppProfile) {
      console.error("Error retrieving Konsulta Profile: ", errorKppProfile);
    }
  }, [
    respUserDetails,
    respKonsultaProfile,
    fetchingUserProfile,
    fetchingKppProfile,
    errorKppProfile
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
    setUserId(id);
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
