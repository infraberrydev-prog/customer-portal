import { Navigate, Outlet, useLocation } from "react-router-dom";

import InApp from "../pages/InApp";
import { useAuthStore } from "../stores/global/auth";
import { useEffect } from "react";
import { useNavigateAnimation } from "../utils/hooks/useNavigateAnimation";
import { useMNSideMenuStore } from "../components/MNSideMenu/store";
import { find, isEmpty } from "lodash";
import ROUTES_URL from "./constants/routes";
import Landing from "../pages/Landing";
import { shallow } from "zustand/shallow";

const AuthenticatedContainer = () => {
  const location = useLocation();
  const [authUser, pageView, userAllowedUrls] = useAuthStore(
    (store) => [store.authUser, store.pageView, store.userAllowedUrls],
    shallow
  );

  const { sideMenuItems } = useMNSideMenuStore();
  const { goTo } = useNavigateAnimation();

  // handles if the location of user is not exists in pageView sideMenuItems redirects to home, else preserve the Page Location
  useEffect(() => {
    // TODO: transfer and recheck implementation once PERMISSION / RBAC ready
    const isLocationExists = find(
      userAllowedUrls,
      (url: string) => url === location.pathname
    );
    console.log("isLocationExists ---- ", isLocationExists, userAllowedUrls);
    if (
      !isLocationExists &&
      !isEmpty(userAllowedUrls) &&
      location.pathname !== ROUTES_URL.notAllowed // todo: recheck implementation for 403 this when Permission API is ready
    ) {
      // goTo(ROUTES_URL.home.index); temporary disabled the home page
      goTo(ROUTES_URL.konsultaProfile.index);
    }
  }, [location, pageView, sideMenuItems]);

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
