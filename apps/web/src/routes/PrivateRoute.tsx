import { Outlet } from "react-router-dom";
import ROUTES_URL from "./constants/routes";
import AuthenticatedContainer from "./AuthenticatedContainer";
import Profile from "../pages/InApp/Profile/Profile";
import CompanyProfile from "pages/InApp/CompanyProfile/CompanyProfile";
import Home from "../pages/InApp/Home/Home";
// import HealthCredits from "../pages/InApp/HealthCredits/HealthCredits";
// import HealthGoals from "../pages/InApp/HealthGoals/HealthGoals";
// import HealthGoalForm from "pages/InApp/HealthGoals/HealthGoalForm/HealthGoalForm";
// import Products from "../pages/InApp/Products/Products";
// import Accounts from "pages/InApp/Accounts/Accounts";
// import AccountDetails from "pages/InApp/Accounts/AccountDetails/AccountDetails";
// import HealthConfiguration from "pages/InApp/HealthConfiguration/HealthConfiguration";
// import HealthConfigForm from "pages/InApp/HealthConfiguration/HealthConfigForm/HealthConfigForm";
// import DisbursementBreakdown from "pages/InApp/HealthCredits/HrView/DisbursementBreakdown/DisbursementBreakdown";
import KonsultaProfile from "pages/InApp/KonsultaProfile/KonsultaProfile";
import MemberManagement from "pages/InApp/MemberManagement/MemberManagement";
import AuditTrail from "pages/InApp/AuditTrail/AuditTrail";
import MemberKppSignUp from "pages/Landing/MemberKppSignUp/MemberKppSignUp";
import MemberManagementForm from "pages/InApp/MemberManagement/MemberManagementForm/MemberManagementForm";
import ViewDetails from "../pages/InApp/AuditTrail/ViewDetails/ViewDetails";
import MemberDetails from "pages/InApp/MemberManagement/MemberDetails/MemberDetails";
import MemberLinkedIds from "pages/InApp/MemberLinkedIds/MemberLinkedIds";
import MemberLinkAnId from "pages/InApp/MemberLinkedIds/MemberLinkAnId/MemberLinkAnId";
import MemberVerifyAnId from "pages/InApp/MemberLinkedIds/MemberVerifyAnId/MemberVerifyAnId";
import MemberCertificate from "pages/Landing/MemberCertificate/MemberCertificate";

const PrivateRoutes = () => {
  return [
    {
      element: <AuthenticatedContainer />,
      children: [
        {
          element: <Outlet />, // accessPermision
          children: [
            {
              path: ROUTES_URL.home.index,
              element: <Home />,
            },
          ],
        },
        {
          element: <Outlet />, // accessPermision
          children: [
            {
              path: ROUTES_URL.konsultaProfile.index,
              element: <KonsultaProfile />,
            },
          ],
        },
        {
          element: <Outlet />, // accessPermision
          children: [
            {
              path: ROUTES_URL.memberManagement.index,
              element: <MemberManagement />,
            },
          ],
        },
        {
          element: <Outlet />, // accessPermision
          children: [
            {
              path: ROUTES_URL.memberManagement.addMember,
              element: <MemberManagementForm />,
            },
          ],
        },
        {
          element: <Outlet />, // accessPermision
          children: [
            {
              path: ROUTES_URL.memberManagement.viewMember,
              element: <MemberDetails />,
            },
          ],
        },
        {
          element: <Outlet />, // accessPermision
          children: [
            {
              path: ROUTES_URL.auditTrail.index,
              element: <AuditTrail />,
            },
            {
              path: ROUTES_URL.auditTrail.details,
              element: <ViewDetails />,
            },
          ],
        },
        // {
        //   element: <Outlet />, // accessPermision
        //   children: [
        //     {
        //       path: ROUTES_URL.healthCredits.index,
        //       element: <HealthCredits />,
        //     },
        //     {
        //       path: ROUTES_URL.healthCredits.disburse,
        //       element: <DisbursementBreakdown />,
        //     },
        //   ],
        // },
        // {
        //   element: <Outlet />, // accessPermision
        //   children: [
        //     {
        //       path: ROUTES_URL.healthConfig.index,
        //       element: <HealthConfiguration />,
        //     },
        //     {
        //       path: ROUTES_URL.healthConfig.setup,
        //       element: <HealthConfigForm />,
        //     },
        //   ],
        // },
        // {
        //   element: <Outlet />, // accessPermision
        //   children: [
        //     {
        //       path: ROUTES_URL.accounts.index,
        //       element: <Accounts />,
        //     },
        //     {
        //       path: ROUTES_URL.accounts.accountDetails,
        //       element: <AccountDetails />,
        //     },
        //   ],
        // },
        // {
        //   element: <Outlet />, // accessPermision
        //   children: [
        //     {
        //       path: ROUTES_URL.healthGoals.index,
        //       element: <HealthGoals />,
        //     },
        //     {
        //       path: ROUTES_URL.healthGoals.addHealthGoal,
        //       element: <HealthGoalForm />,
        //     },
        //     {
        //       path: ROUTES_URL.healthGoals.viewHealthGoal,
        //       element: <HealthGoalForm />,
        //     },
        //   ],
        // },
        // {
        //   element: <Outlet />, // accessPermision
        //   children: [
        //     {
        //       path: ROUTES_URL.products.index,
        //       element: <Products />,
        //     },
        //   ],
        // },
        {
          element: <Outlet />, // accessPermision
          children: [
            {
              path: ROUTES_URL.memberLinkedIds.index,
              element: <MemberLinkedIds />,
            },
          ],
        },
        {
          element: <Outlet />, // accessPermision
          children: [
            {
              path: ROUTES_URL.memberLinkedIds.linkAnId,
              element: <MemberLinkAnId />,
            },
          ],
        },
        {
          element: <Outlet />, // accessPermision
          children: [
            {
              path: ROUTES_URL.memberLinkedIds.verifyAnId,
              element: <MemberVerifyAnId />,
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
        {
          element: <Outlet />, // accessPermision
          children: [
            {
              path: ROUTES_URL.companyProfile.index,
              element: <CompanyProfile />,
            },
          ],
        },
        {
          element: <Outlet />, // accessPermision
          children: [
            {
              path: ROUTES_URL.member.index,
              element: <MemberKppSignUp />,
            },
          ],
        },
        {
          element: <Outlet />, // accessPermision
          children: [
            {
              path: ROUTES_URL.member.certificate,
              element: <MemberCertificate />,
            },
          ],
        },
        {
          element: <Outlet />, // accessPermision
          children: [
            {
              path: ROUTES_URL.notAllowed,
              element: <>Not Allowed</>,
            },
          ],
        },
      ],
    },
    {
      element: <MemberKppSignUp />,
      path: ROUTES_URL.member.index,
    },
  ];
};
export default PrivateRoutes;
