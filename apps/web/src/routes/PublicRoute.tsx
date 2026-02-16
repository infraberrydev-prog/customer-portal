import UnauthenticatedContainer from "./UnauthenticatedContainer";
import ROUTES_URL from "./constants/routes";

import { Navigate } from "react-router-dom";
import LogIn from "../pages/Landing/LogIn/LogIn";
import ForgotPassword from "pages/Landing/ForgotPassword/ForgotPassword";
import ResetPassword from "pages/Landing/ResetPassword/ResetPassword";
import LoginCredentials from "pages/Landing/LoginCredentials/LoginCredentials";
import SiteStates from "../pages/SiteStates";
import NotFound from "../pages/SiteStates/NotFound/NotFound";
import MemberCertificate from "pages/Landing/MemberCertificate/MemberCertificate";
import Verification from "../pages/Landing/Verification/Verification";
import MemberProfileSetup from "../pages/Landing/MemberProfileSetup/MemberProfileSetup";
import CancelSetup from "../pages/Landing/CancelSetup/CancelSetup";
import CompletedSetup from "../pages/Landing/CompletedSetup/CompletedSetup";
import MemberIdFullDetails from "pages/Landing/MemberIdFullDetails/MemberIdFullDetails";
import RedeemVoucher from "pages/Landing/Shop/RedeemVoucher/RedeemVoucher";
import CreateAccount from "pages/Landing/CreateAccount/CreateAccount";
import CompletedProfileSetup from "pages/Landing/CreateAccount/CompletedProfileSetup/CompletedProfileSetup";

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
          element: <Verification />,
          path: ROUTES_URL.account.verify,
        },
        {
          element: <MemberProfileSetup />,
          path: ROUTES_URL.account.setup,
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
          element: <LoginCredentials />,
          path: ROUTES_URL.loginCredentials,
        },
        {
          element: <ResetPassword type="setup" />,
          path: ROUTES_URL.setPassword,
        },
        {
          path: ROUTES_URL.member.certificate,
          element: <MemberCertificate />,
        },
        {
          path: ROUTES_URL.account.cancelSetup,
          element: <CancelSetup />,
        },
        {
          path: ROUTES_URL.account.completedSetup,
          element: <CompletedSetup />,
        },
        {
          path: ROUTES_URL.shop.redeemVoucher,
          element: <RedeemVoucher />,
        },
        {
          path: ROUTES_URL.create.setup,
          element: <CreateAccount />,
        },
        { 
          path: ROUTES_URL.create.completedSetup ,
          element: <CompletedProfileSetup />,
        },
      ],
    },
    {
      path: ROUTES_URL.idFullDetails,
      element: <MemberIdFullDetails />,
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
