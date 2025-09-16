import { Navigate, Outlet, useLocation, useParams } from "react-router-dom";
import Landing from "../pages/Landing";
import { useAuthStore } from "../stores/global/auth";
import ROUTES_URL from "./constants/routes";

const UnauthenticatedContainer = () => {
  const location = useLocation();
  const { id } = useParams();
  const { authUser } = useAuthStore();
  const isMemberCert =
    location.pathname ===
    (ROUTES_URL.member.certificate.includes(":id") &&
      ROUTES_URL.member.certificate.replace(":id", id ? id.toString() : ""));
  const isMaintenance = location.pathname === ROUTES_URL.maintenance;
  return (
    <Landing>
      {authUser && !isMemberCert && !isMaintenance ? (
        <Navigate to={ROUTES_URL.home.index} replace />
      ) : (
        <Outlet />
      )}
    </Landing>
  );
};

export default UnauthenticatedContainer;
