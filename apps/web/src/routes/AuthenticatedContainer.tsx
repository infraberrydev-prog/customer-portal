import { Navigate, Outlet, useLocation, useParams } from "react-router-dom";

import InApp from "../pages/InApp";
import { useAuthStore } from "../stores/global/auth";
import { useEffect } from "react";
import { useNavigateAnimation } from "../utils/hooks/useNavigateAnimation";
import { useMNSideMenuStore } from "../components/MNSideMenu/store";
import { find, includes, isEmpty } from "lodash";
import ROUTES_URL from "./constants/routes";
import { shallow } from "zustand/shallow";
import { startTokenExpiryCheck, stopTokenExpiryCheck } from "../utils/global";
import { useMNDialogStore } from "../components/MNDialog/store";
import WarningLogOut from "./WarningLogOut";
import Landing from "../pages/Landing";
import {
  MEMBER_STATUS_CONFIG,
  PAGE_VIEW_CONFIG,
} from "../types/Global/constants";
import { UserRole } from "../types/User/users";
import { useLoginStore } from "../pages/Landing/LogIn/useLoginStore";
import { ALLOWED_ADMIN_ROLES_ID } from "../types/Global/roles";

const AuthenticatedContainer = () => {
  const location = useLocation();
  const { resetLoginStore } = useLoginStore();
  const { id } = useParams();
  const [authUser, pageView, userAllowedUrls, authToken, setPageView] =
    useAuthStore(
      (store) => [
        store.authUser,
        store.pageView,
        store.userAllowedUrls,
        store.authToken,
        store.setPageView,
      ],
      shallow
    );
  const { showDialog } = useMNDialogStore();

  const { sideMenuItems } = useMNSideMenuStore();
  const { goTo } = useNavigateAnimation();
  const { emailAddress } = useLoginStore();

  const handleLogOutSession = () => {
    const handleShowLogOutWarning = () => {
      showDialog({ dialogComponent: <WarningLogOut />, hideCloseBtn: true });
    };
    if (authToken && authUser) {
      // Start the token expiry check
      startTokenExpiryCheck(authToken?.tokenExpiry, handleShowLogOutWarning);
      // Clean up the interval when the component unmounts
      return () => stopTokenExpiryCheck();
    }
  };

  useEffect(() => {
    if (authToken && authUser) {
      handleLogOutSession();
    }
  }, [location, authToken, authUser]);

  // handles if the location of user is not exists in pageView sideMenuItems redirects to home, else preserve the Page Location
  useEffect(() => {
    // TODO: transfer and recheck implementation once PERMISSION / RBAC ready
    const isLocationExists = find(
      userAllowedUrls,
      (url: string) =>
        url === location.pathname ||
        (url.includes(":id") &&
          url.replace(":id", id ? id.toString() : "") === location.pathname)
    );
    // console.log("isLocationExists ---- ", isLocationExists, userAllowedUrls);
    if (
      !isLocationExists &&
      !isEmpty(userAllowedUrls) &&
      location.pathname !== ROUTES_URL.notAllowed // todo: recheck implementation for 403 this when Permission API is ready
    ) {
      // goTo(ROUTES_URL.home.index); //temporary disabled the home page
      if (pageView === "employee") {
        goTo(ROUTES_URL.home.index);
      } else {
        goTo(ROUTES_URL.memberManagement.index);
      }
    }
  }, [location, pageView, sideMenuItems]);

  // TODO: RBAC revisit this once table and api for RBAC is okay
  useEffect(() => {
    if (authUser && authUser.roles && authUser.profile.status) {
      const isAllowedRole = !isEmpty(
        find(authUser?.roles, (role: UserRole) =>
          includes(ALLOWED_ADMIN_ROLES_ID, role.id)
        )
      ); // todo: RBAC move this - to util check

      const isInActiveUserRole =
        isAllowedRole && authUser?.profile.status === MEMBER_STATUS_CONFIG.I.id;
      if (
        //
        (isAllowedRole && isInActiveUserRole) ||
        (isAllowedRole &&
          emailAddress === authUser.employmentInformation?.workEmailAddress)
      ) {
        setPageView(PAGE_VIEW_CONFIG.hr);

        // clear login store
        resetLoginStore();
      }
    }
  }, [authUser, emailAddress]);

  if (location.pathname === ROUTES_URL.member.index) {
    return (
      <Landing>
        <Outlet />
      </Landing>
    );
  }
  return authUser && !isEmpty(authUser) ? (
    <InApp>
      <Outlet />
    </InApp>
  ) : (
    <Navigate to={ROUTES_URL.logIn} replace />
  );
};

export default AuthenticatedContainer;
