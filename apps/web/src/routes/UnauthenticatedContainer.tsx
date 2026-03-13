import {
  matchPath,
  Navigate,
  Outlet,
  useLocation,
  useParams,
} from "react-router-dom";
import Landing from "../pages/Landing";
import { useAuthStore } from "../stores/global/auth";
import ROUTES_URL from "./constants/routes";
import { useEffect } from "react";
import { useCheckRedirectionActivate } from "utils/hooks/useProductActivation";
import { useProfileSetupStore } from "pages/Landing/CreateAccount/useProfileSetupStore";

const UnauthenticatedContainer = () => {
  const location = useLocation();
  const { id } = useParams();
  const { authUser } = useAuthStore();
  const { retrievedProductCode } = useCheckRedirectionActivate(false);
  const { setActivationCode } = useProfileSetupStore();
  const isMemberCert =
    location.pathname ===
    (ROUTES_URL.member.certificate.includes(":id") &&
      ROUTES_URL.member.certificate.replace(":id", id ? id.toString() : ""));

  const isShopRedeemVoucher = matchPath(
    { path: ROUTES_URL.shop.redeemVoucher, caseSensitive: true, end: true },
    location.pathname
  );

  useEffect(() => {
    if (retrievedProductCode) {
      setActivationCode(retrievedProductCode);
    }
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
