import UnauthenticatedContainer from "./UnauthenticatedContainer";
import ROUTES_URL from "./constants/routes";

import { Navigate } from "react-router-dom";
import LogIn from "../pages/Landing/LogIn/LogIn";
import ForgotPassword from "pages/Landing/ForgotPassword/ForgotPassword";
import ResetPassword from "pages/Landing/ResetPassword/ResetPassword";
import SiteStates from "../pages/SiteStates";
import NotFound from "../pages/SiteStates/NotFound/NotFound";
import SignUp from "../pages/Landing/SignUp/SignUp";

const PublicRoutes = () => {
  return [
    {
      element: <UnauthenticatedContainer />,
      children: [
        {
          element: <LogIn />,
          path: ROUTES_URL.logIn,
        },
        {
          element: <SignUp />,
          path: ROUTES_URL.signUp,
        },
        {
          element: <ForgotPassword />,
          path: ROUTES_URL.forgotPassword,
        },
        {
          element: <ResetPassword type="reset" />,
          path: ROUTES_URL.resetPassword,
        },
        {
          element: <ResetPassword type="setup" />,
          path: ROUTES_URL.setPassword,
        },
      ],
    },
    { path: "/", element: <Navigate to={ROUTES_URL.logIn} replace /> },
    {
      element: <SiteStates />, // todo: create global page wrapper
      children: [
        {
          path: ROUTES_URL.notFound,
          element: <NotFound />,
        },
      ],
    },
    { path: "*", element: <Navigate to="/404" replace /> },
  ];
};
export default PublicRoutes;
