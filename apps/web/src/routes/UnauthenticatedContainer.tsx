import { Navigate, Outlet } from "react-router-dom";
import Landing from "../pages/Landing";
import { useAuthStore } from "../stores/global/auth";
import ROUTES_URL from "./constants/routes";

const UnauthenticatedContainer = () => {
  const { authUser } = useAuthStore();

  return (
    <Landing>
      {authUser ? <Navigate to={ROUTES_URL.konsultaProfile.index} replace /> : <Outlet />}
    </Landing>
  );
};

export default UnauthenticatedContainer;
