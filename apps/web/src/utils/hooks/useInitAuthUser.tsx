// eslint-disable-next-line @typescript-eslint/no-unsafe-argument
import { useEffect, useRef, useState } from "react";
import { AuthToken, UserRole } from "types/User/users";
import { useQuery } from "@tanstack/react-query";
import { find, includes, isEmpty } from "lodash";
import { getUserProfile } from "services/auth";
// import { getMemberKppProfile } from "services/kpp/members"; // todo: enable this if konsulta feature is needed
import { shallow } from "zustand/shallow";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { useLoginStore } from "pages/Landing/LogIn/useLoginStore";
import { useMNDisplayError } from "./useMNDisplayError";
import { useFetchLinkedIds } from "./useFetchLinkedIds";
import { useCheckRedirectionActivate, useProductActivationMutation } from "./useProductActivation";
import { useAuthStore } from "stores/global/auth";
import { ALLOWED_ADMIN_ROLES_ID } from "types/Global/roles";
import { MEMBER_STATUS_CONFIG } from "types/Global/constants";
import { RENDER_PAGE } from "pages/Landing/LogIn/config";
import { usePurchasesStore } from "pages/InApp/Purchases/store";

const managementAppUrl = import.meta.env.VITE_MANAGEMENT_APP_URL;

export const useInitAuthUser = () => {
  const { setRenderPage, resetLoginForm, emailAddress } = useLoginStore();
  const [userEmail, setUserEmail] = useState<null | string>(null);
  const [authUser, authToken, setAuthToken, setAuthUser] = useAuthStore(
    (store) => [
      store.authUser,
      store.authToken,
      store.setAuthToken,
      store.setAuthUser,
      // store.setUserKppProfile, // todo: enable this if konsulta feature is needed
    ],
    shallow
  );

  const {
    error: errorUserProfile,
    isError: isErrorUserProfile,
    data: respUserDetails,
    isFetching: fetchingUserProfile,
    refetch: refetchUserProfile,
  } = useQuery({
    queryKey: ["GET_USER_PROFILE", userEmail, authToken],
    queryFn: async () => {
      const authUserEmail =
        authUser && !isEmpty(authUser)
          ? authUser.profile.personal.email
          : userEmail;
      if (!authUserEmail) return null;
      const resp = await getUserProfile({ email: authUserEmail });
      return resp;
    },
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const { refetchMemberLinkedIdList } = useFetchLinkedIds();

  useMNDisplayError({
    error: errorUserProfile,
    isError: isErrorUserProfile,
  });

  // todo: enable this if konsulta feature is needed
  // const {
  //   data: respKonsultaProfile,
  //   isFetching: fetchingKppProfile,
  //   refetch: refetchKPPProfile,
  // } = useQuery({
  //   queryKey: ["GET_MEMBER_KPP_PROFILE", respUserDetails],
  //   queryFn: async () => {
  //     if (!respUserDetails) return null;
  //     const resp = await getMemberKppProfile({
  //       memberExternalID: respUserDetails.data.profile.id,
  //     });
  //     return resp;
  //   },
  //   enabled: !!authToken,
  //   refetchOnWindowFocus: false,
  //   retry: 1,
  // });
  // TODO: RBAC - this is RBAC can be a global hooks once RBAC is READY
  useEffect(() => {
    if (!fetchingUserProfile) {
      if (respUserDetails) {
        const userRoles: UserRole[] = respUserDetails.data.roles;
        const userStatus = respUserDetails.data.profile.status;
        const allowedStatus = includes(
          [MEMBER_STATUS_CONFIG.A.id, MEMBER_STATUS_CONFIG.E.id],
          userStatus
        );
        const isWorkEmail =
          respUserDetails.data.employmentInformation &&
          emailAddress ===
            respUserDetails.data.employmentInformation?.workEmailAddress &&
          !isEmpty(
            respUserDetails.data.employmentInformation?.workEmailAddress
          ) &&
          respUserDetails.data.employmentInformation?.workEmailAddress;
        const isAdmin = find(userRoles, (role) =>
          includes(ALLOWED_ADMIN_ROLES_ID, role.id)
        );
        if ((isAdmin && isWorkEmail) || !allowedStatus) {
          showToast("info", {
            message:
              "You'll be redirected to Management Portal. Please Try Again",
          });
          setRenderPage(RENDER_PAGE.login);
          resetLoginForm();
          window.open(managementAppUrl);
        } else {
          if (!allowedStatus) {
            showToast("error", { message: "Account is not yet activated" });
            setRenderPage(RENDER_PAGE.login);
            resetLoginForm();
          } else {
            // todo: RBAC - remove this if rbac is okay
            // remove(userRoles as UserRole[], (role) =>
            //   includes(ALLOWED_ADMIN_ROLES_ID, role.id)
            // );
            // setAuthUser({ ...respUserDetails.data });
            const filteredRoles = userRoles.filter(
              (role) => !includes(ALLOWED_ADMIN_ROLES_ID, role.id)
            );
            setAuthUser({
              ...respUserDetails.data,
              roles: filteredRoles,
            });
          }
        }
      }
    }
    // todo: enable this if konsulta feature is needed
    // if (respUserDetails) {
    //   if (respKonsultaProfile) {
    //     setUserKppProfile({ ...respKonsultaProfile.konsulta });
    //   }
    // }
  }, [
    respUserDetails,
    // respKonsultaProfile, // todo: enable this if konsulta feature is needed
    fetchingUserProfile,
    // fetchingKppProfile, // todo: enable this if konsulta feature is needed
  ]);

  // Activation of Purchased Product Code
  const { setActivationSuccess, setIsLoadingActivation, redirectionActivateProduct } = useLoginStore();
  const { setActivatedProductDetails } = usePurchasesStore();
  const { retrievedProductCode } = useCheckRedirectionActivate();
  const { data: activateProductData, mutate: activateProduct } = useProductActivationMutation(() => {
    setActivationSuccess(true);
    setIsLoadingActivation(false);
    if (activateProductData) setActivatedProductDetails(activateProductData.data);
  }, () => {
    setActivationSuccess(false);
  });

  const hasActivatedRef = useRef(false);
  useEffect(() => {
    if (!respUserDetails) return;
    if (!retrievedProductCode) return;
    if (!redirectionActivateProduct) return;
    if (hasActivatedRef.current) return;
  
    hasActivatedRef.current = true;
    setIsLoadingActivation(true);
  
    activateProduct(
      {
        productCode: retrievedProductCode,
        memberExternalId: respUserDetails.data.profile.id,
      },
    )
  }, [retrievedProductCode, respUserDetails]);

  const handleFetchUser = ({
    email,
    token,
  }: {
    email: string;
    token?: AuthToken;
  }) => {
    setUserEmail(email);
    setAuthToken(token ? token : null);
    // todo: enable this if konsulta feature is needed
    // if (id && token) {
    //   refetchKPPProfile();
    // }
  };

  const handleRefetchUserData = () => {
    refetchUserProfile();
    refetchMemberLinkedIdList();
    // refetchKPPProfile(); // todo: enable this if KPP is okay
  };
  const handleCleanUp = () => {};
  return {
    handleFetchUser,
    handleCleanUp,
    handleRefetchUserData,
    refetchUserProfile,
    fetchingUserProfile,
  };
};
