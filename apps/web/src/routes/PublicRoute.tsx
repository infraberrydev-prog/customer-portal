import UnauthenticatedContainer from "./UnauthenticatedContainer/UnauthenticatedContainer";
import ROUTES_URL from "./constants/routes";

import { Navigate, Outlet } from "react-router-dom";
import MNBackButton from "../components/MNBackButton/MNBackButton";
import LogIn from "../pages/LogIn/LogIn";

const PublicRoutes = () => {
  return [
    {
      element: <UnauthenticatedContainer />,
      children: [
        {
          element: <LogIn />,
          path: ROUTES_URL.logIn,
        },
      ],
    },
    {
      element: <Outlet />, // todo: create global page wrapper
      children: [
        {
          path: ROUTES_URL.notFound,
          element: (
            <div className="page-404">
              <MNBackButton label="Back" />
              <div className="mn-font-xl primary">404: Page Not Found</div>
            </div>
          ),
        },
      ],
    },
    { path: "/", element: <Navigate to={ROUTES_URL.logIn} replace /> },
    { path: "*", element: <Navigate to="/404" replace /> },
  ];
};
export default PublicRoutes;
