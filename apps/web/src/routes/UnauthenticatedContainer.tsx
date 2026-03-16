import { useEffect } from "react";
import {
  matchPath,
  Navigate,
  Outlet,
  useLocation,
  useParams,
} from "react-router-dom";
import { useAuthStore } from "../stores/global/auth";
import { useCheckRedirectionActivate } from "utils/hooks/useProductActivation";
import { useProfileSetupStore } from "pages/Landing/CreateAccount/useProfileSetupStore";
import ROUTES_URL from "./constants/routes";
import Landing from "../pages/Landing";
import { isEmpty } from "lodash";

const UnauthenticatedContainer = () => {
  const location = useLocation();
  const { id } = useParams();
  const { authUser } = useAuthStore();
  const { retrievedProductCode } = useCheckRedirectionActivate(false);
  const { setActivationSources } = useProfileSetupStore();
  const isMemberCert =
    location.pathname ===
    (ROUTES_URL.member.certificate.includes(":id") &&
      ROUTES_URL.member.certificate.replace(":id", id ? id.toString() : ""));

  const isShopRedeemVoucher = matchPath(
    { path: ROUTES_URL.shop.redeemVoucher, caseSensitive: true, end: true },
    location.pathname
  );

  useEffect(() => {
    if (retrievedProductCode && !isEmpty(authUser)) {
      setActivationSources({
        code: retrievedProductCode,
        source: "home",
      });
    }
    // Do not include authUser in the dependencies to avoid unwanted state update 
    // since this is only meant to set the activation source when there's a retrieved product code on initial load
  }, [retrievedProductCode]);

  return (
    <Landing>
      {authUser && !isMemberCert && !isShopRedeemVoucher ? (
        <Navigate to={ROUTES_URL.home.index} replace />
      ) : (
        <Outlet />
      )}
    </Landing>
  );
};

export default UnauthenticatedContainer;
