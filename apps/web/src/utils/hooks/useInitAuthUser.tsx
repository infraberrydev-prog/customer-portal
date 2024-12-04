import { useEffect, useState } from "react";
import { AuthToken } from "../../types/User/users";
import { useQuery } from "@tanstack/react-query";
import { getUserProfile } from "../../services/auth";
import { useAuthStore } from "../../stores/global/auth";
import { shallow } from "zustand/shallow";

export const useInitAuthUser = () => {
  const [userEmail, setUserEmail] = useState<null | string>(null);
  const [authToken, setAuthToken, setAuthUser, setUserKppProfile] =
    useAuthStore(
      (store) => [
        store.authToken,
        store.setAuthToken,
        store.setAuthUser,
        store.setUserKppProfile,
      ],
      shallow
    );

  const { data: respUserDetails, refetch } = useQuery({
    queryKey: ["GET_USER_PROFILE", userEmail, authToken],
    queryFn: async () => {
      if (!userEmail && !authToken) return null;
      const resp = await getUserProfile({ email: userEmail as string });
      return resp;
    },
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (respUserDetails) {
      console.log(
        "---- setAuthUSer this ----- and konsulta Profile",
        respUserDetails
      );
      setAuthUser({ userDetails: respUserDetails.user });
      setUserKppProfile(respUserDetails.konsulta);
    }
  }, [respUserDetails]);

  console.log("authToken -- userEmail ---- ", authToken, userEmail);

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
    refetch();
  };
  const handleCleanUp = () => {};
  return {
    handleFetchUser,

    handleCleanUp,
    handleRefetchUserData,
  };
};
