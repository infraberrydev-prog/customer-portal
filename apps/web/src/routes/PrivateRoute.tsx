import { Outlet } from "react-router-dom";
import ROUTES_URL from "./constants/routes";
import AuthenticatedContainer from "./AuthenticatedContainer/AuthenticatedContainer";
import Home from "../pages/Home/Home";
import HealthGoals from "../pages/HealthGoals/HealthGoals";
import HealthCredits from "../pages/HealthCredits/HealthCredits";
import Products from "../pages/Products/Products";
import Profile from "../pages/Profile/Profile";

const PrivateRoutes = () => {
  return {
    element: <AuthenticatedContainer />,
    children: [
      {
        path: ROUTES_URL.home.index,
        element: <Home />,
      }, // TODO: enable this once there's new URL and page in the future
      {
        element: <Outlet />, // accessPermision
        children: [
          {
            path: ROUTES_URL.healthCredits.index,
            element: <HealthCredits />,
          },
        ],
      },
      {
        element: <Outlet />, // accessPermision
        children: [
          {
            path: ROUTES_URL.healthGoals.index,
            element: <HealthGoals />,
          },
        ],
      },
      {
        element: <Outlet />, // accessPermision
        children: [
          {
            path: ROUTES_URL.products.index,
            element: <Products />,
          },
        ],
      },
      {
        element: <Outlet />, // accessPermision
        children: [
          {
            path: ROUTES_URL.profile.index,
            element: <Profile />,
          },
        ],
      },
    ],
  };
};
export default PrivateRoutes;
