import { useEffect, useState } from "react";
import { AuthToken } from "../../types/User/users";
import { useQuery } from "@tanstack/react-query";
import { getUserProfile } from "../../services/auth";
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

  const { data: respUserDetails, refetch } = useQuery({
    queryKey: ["GET_USER_PROFILE", userEmail, authToken],
    queryFn: async () => {
      const emailParams = userEmail
        ? userEmail
        : authUser
        ? authUser?.userDetails.email
        : "";
      if (!userEmail && !authToken && isEmpty(emailParams)) return null;

      const resp = await getUserProfile({ email: emailParams });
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
