import {
  // AccountsIcon,
  // HealthConfigIcon,
  // HeartIcon,
  HomeIcon,
  LoaSidebarIcon,
  ReimbursementSidebarIcon,
  // ProductsIcon,
  // WalletIcon,
  // TablerStethoscope,
} from "../../assets";
import ROUTES_URL from "../../routes/constants/routes";

// !NOTE: all commented items are ask to remove due to no Business application yet
// https://medilinknetwork.atlassian.net/browse/PHILG-1347
// TODO: change or transfer this in permission config

export const EMPLOYEE_ALLOWED_URLS = [
  ROUTES_URL.home.index,
  // ROUTES_URL.konsultaProfile.index,
  // ROUTES_URL.healthCredits.index,
  // ROUTES_URL.healthGoals.index,
  // ROUTES_URL.healthGoals.addHealthGoal,
  // ROUTES_URL.healthGoals.viewHealthGoal, // static for now
  // ROUTES_URL.products.index,
  ROUTES_URL.memberLinkedIds.index,
  ROUTES_URL.memberLinkedIds.linkAnId,
  ROUTES_URL.memberLinkedIds.editAnId,
  ROUTES_URL.memberLinkedIds.verifyAnId,
  ROUTES_URL.profile.index,
  ROUTES_URL.member.index,
  ROUTES_URL.member.certificate,
  // ROUTES_URL.loa.request,
  // ROUTES_URL.loa.view,
  // ROUTES_URL.loa.viewDetails,
  // ROUTES_URL.reimbursement.request,
  // ROUTES_URL.reimbursement.viewDetails,
];

export const EMPLOYEE_NAV_ITEMS = [
  {
    url: ROUTES_URL.home.index,
    text: "Home",
    icon: <HomeIcon />,
  },
  // {
  //   url: ROUTES_URL.loa.view,
  //   text: "Loa Requests",
  //   icon: <LoaSidebarIcon />,
  // },
  // {
  //   url: ROUTES_URL.reimbursement.view,
  //   text: "Reimbursements",
  //   icon: <ReimbursementSidebarIcon />,
  // },
  // {
  //   url: ROUTES_URL.konsultaProfile.index,
  //   text: "PhilHealth Konsulta",
  //   icon: <TablerStethoscope />,
  //   disabled: true,
  // },
  // {
  //   url: ROUTES_URL.healthCredits.index,
  //   text: "Health Credits",
  //   icon: <WalletIcon />,
  //   disabled: true,
  // },
  // {
  //   url: ROUTES_URL.healthGoals.index,
  //   text: "Health Goals",
  //   icon: <HeartIcon />,
  //   disabled: true,
  // },
  // {
  //   url: ROUTES_URL.products.index,
  //   text: "Products",
  //   icon: <ProductsIcon />,
  //   disabled: true,
  // },
];

export const PAYOR_ALLOWED_URLS = [
  ROUTES_URL.home.index,
  // ROUTES_URL.memberLinkedIds.index,
  // ROUTES_URL.memberLinkedIds.linkAnId,
  // ROUTES_URL.memberLinkedIds.editAnId,
  // ROUTES_URL.memberLinkedIds.verifyAnId,
  ROUTES_URL.profile.index,
  ROUTES_URL.member.index,
  // ROUTES_URL.member.certificate,
  ROUTES_URL.loa.request,
  ROUTES_URL.loa.view,
  ROUTES_URL.loa.viewDetails,
  ROUTES_URL.reimbursement.request,
  ROUTES_URL.reimbursement.viewDetails,
];

export const PAYOR_NAV_ITEMS = [
  {
    url: ROUTES_URL.home.index,
    text: "Home",
    icon: <HomeIcon />,
  },
  {
    url: ROUTES_URL.loa.view,
    text: "Loa Requests",
    icon: <LoaSidebarIcon />,
  },
  {
    url: ROUTES_URL.reimbursement.view,
    text: "Reimbursements",
    icon: <ReimbursementSidebarIcon />,
  },
];
