import {
  // AccountsIcon,
  // HealthConfigIcon,
  // HeartIcon,
  HomeIcon,
  // ProductsIcon,
  // WalletIcon,
  TablerStethoscope,
  AccountsIcon,
  FileCodeIcon,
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
];
export const HR_ALLOWED_URLS = [
  // ROUTES_URL.home.index,
  ROUTES_URL.accounts.index,
  ROUTES_URL.memberManagement.index,
  ROUTES_URL.memberManagement.addMember,
  ROUTES_URL.memberManagement.viewMember,
  ROUTES_URL.auditTrail.index,
  ROUTES_URL.auditTrail.details,
  ROUTES_URL.accounts.accountDetails, // static for now
  // ROUTES_URL.healthCredits.index,
  // ROUTES_URL.healthCredits.disburse,
  ROUTES_URL.memberLinkedIds.index,
  ROUTES_URL.memberLinkedIds.linkAnId,
  ROUTES_URL.memberLinkedIds.editAnId,
  ROUTES_URL.memberLinkedIds.verifyAnId,
  // ROUTES_URL.healthConfig.index,
  // ROUTES_URL.healthConfig.setup,
  ROUTES_URL.companyProfile.index,
  ROUTES_URL.profile.index,
];

export const EMPLOYEE_NAV_ITEMS = [
  {
    url: ROUTES_URL.home.index,
    text: "Home",
    icon: <HomeIcon />,
  },
  {
    url: ROUTES_URL.konsultaProfile.index,
    text: "PhilHealth Konsulta",
    icon: <TablerStethoscope />,
  },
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

export const HR_NAV_ITEMS = [
  {
    url: ROUTES_URL.memberManagement.index,
    text: "Member Management",
    icon: <AccountsIcon />,
  },
  {
    url: ROUTES_URL.auditTrail.index,
    text: "Audit Trail",
    icon: <FileCodeIcon />,
    disabled: true, // todo: temp disable - https://medilinknetwork.atlassian.net/browse/PHILG-2315
  },
  // {
  //   url: ROUTES_URL.home.index,
  //   text: "Home",
  //   icon: <HomeIcon />,
  //   hidden: true,
  //   disabled: true,
  // },
  // { url: ROUTES_URL.accounts.index, text: "Accounts", icon: <AccountsIcon /> },
  // {
  //   url: ROUTES_URL.healthCredits.index,
  //   text: "Health Credits",
  //   icon: <WalletIcon />,
  //   disabled: true,
  // },
  // {
  //   url: ROUTES_URL.healthConfig.index,
  //   text: "Health Configuration",
  //   icon: <HealthConfigIcon />,
  //   disabled: true,
  // },
];
