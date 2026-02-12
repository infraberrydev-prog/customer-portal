import { Outlet } from "react-router-dom";
import ROUTES_URL from "./constants/routes";
import AuthenticatedContainer from "./AuthenticatedContainer";
import Profile from "../pages/InApp/Profile/Profile";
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
// import KonsultaProfile from "pages/InApp/KonsultaProfile/KonsultaProfile";
import MemberKppSignUp from "pages/Landing/MemberKppSignUp/MemberKppSignUp";
import MemberLinkedIds from "pages/InApp/LinkedIds/MemberLinkedIds";
import MemberLinkAnId from "pages/InApp/LinkedIds/LinkAnId/LinkAnId";
import MemberEditAnId from "pages/InApp/LinkedIds/EditAnId/EditAnId";
import MemberVerifyAnId from "pages/InApp/LinkedIds/VerifyId/MemberVerifyAnId";
import LoaRequest from "pages/InApp/Loa/LoaRequest/LoaRequest";
import LoaViewDetails from "pages/InApp/Loa/LoaView/LoaViewDetails/LoaViewDetails";
import LoaView from "pages/InApp/Loa/LoaView/LoaView";
import ReimbursementRequest from "pages/InApp/Reimbursement/ReimbursementRequest/ReimbursementRequest";
import ReimbursementView from "pages/InApp/Reimbursement/ReimbursementView/ReimbursementView";
import ReimbursementViewDetails from "pages/InApp/Reimbursement/ReimbursementViewDetails/ReimbursementViewDetails";
import Shop from "pages/InApp/Shop/Shop";
import Products from "pages/InApp/Shop/Catalog/Products/Products";
import ViewProduct from "pages/InApp/Shop/Catalog/Products/ViewProduct/ViewProduct";
import Bag from "pages/InApp/Shop/Bag/Bag";
import HistoryViewDetails from "pages/InApp/Shop/History/HistoryViewDetails/HistoryViewDetails";
import TransactionDetails from "pages/InApp/Shop/TransactionDetails/TransactionDetails";
import QRSuccess from "pages/InApp/Shop/TransactionDetails/QR/QRSuccess/QRSuccess";
import CheckoutQR from "pages/InApp/Shop/TransactionDetails/QR/CheckoutQR/CheckoutQR";
import Purchases from "pages/InApp/Purchases/Purchases";
import ViewPurchase from "pages/InApp/Purchases/ViewPurchase/ViewPurchase";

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
        // {
        //   element: <Outlet />, // accessPermision
        //   children: [
        //     {
        //       path: ROUTES_URL.konsultaProfile.index,
        //       element: <KonsultaProfile />,
        //     },
        //   ],
        // },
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
              path: ROUTES_URL.memberLinkedIds.editAnId,
              element: <MemberEditAnId />,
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
              path: ROUTES_URL.member.index,
              element: <MemberKppSignUp />,
            },
          ],
        },
        {
          element: <Outlet />, // accessPermision
          children: [
            {
              path: ROUTES_URL.loa.request,
              element: <LoaRequest />,
            },
            {
              path: ROUTES_URL.loa.view,
              element: <LoaView />,
            },
            {
              path: ROUTES_URL.loa.viewDetails,
              element: <LoaViewDetails />,
            },
          ],
        },
        {
          element: <Outlet />, // accessPermision
          children: [
            {
              path: ROUTES_URL.reimbursement.request,
              element: <ReimbursementRequest />,
            },
            {
              path: ROUTES_URL.reimbursement.view,
              element: <ReimbursementView />,
            },
            {
              path: ROUTES_URL.reimbursement.viewDetails,
              element: <ReimbursementViewDetails />,
            },
          ],
        },
        {
          element: <Outlet />, // accessPermision
          children: [
            {
              path: ROUTES_URL.shop.index,
              element: <Shop />,
            },
            {
              path: ROUTES_URL.shop.viewBrand,
              element: <Products />,
            },
            {
              path: ROUTES_URL.shop.viewProduct,
              element: <ViewProduct />,
            },
            {
              path: ROUTES_URL.shop.bag,
              element: <Bag />,
            },
            {
              path: ROUTES_URL.shop.historyViewDetails,
              element: <HistoryViewDetails />,
            },
            {
              path: ROUTES_URL.shop.transactionDetails,
              element: <TransactionDetails />,
            },
            {
              path: ROUTES_URL.shop.checkout,
              element: <CheckoutQR />,
            },
            {
              path: ROUTES_URL.shop.paymentSuccess,
              element: <QRSuccess />,
            },
          ],
        },
        {
          element: <Outlet />, // accessPermision
          children: [
            {
              path: ROUTES_URL.purchases.index,
              element: <Purchases />,
            },
            {
              path: ROUTES_URL.purchases.active,
              element: <Products />,
            },
            {
              path: ROUTES_URL.purchases.expired,
              element: <ViewProduct />,
            },
            {
              path: ROUTES_URL.purchases.viewPurchase,
              element: <ViewPurchase />,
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
