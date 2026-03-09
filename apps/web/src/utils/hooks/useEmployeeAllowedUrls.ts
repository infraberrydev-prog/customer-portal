import { 
  ReferralsIcon, 
  PurchaseIcon, 
  LinkIdsIcon,
  IdCard,
  DependentCard,
  Profile,
  ReimbursementIcon,
  LoaIcon,
  LoaIconDisabled,
  LinkIdIcon,
  ReimbursementIconDisabled,
} from "assets/index";
import { HomeOptionsLogoKey } from "types/Global/global";
import { EMPLOYEE_ALLOWED_URLS } from "pages/InApp/config";
import ROUTES_URL from "routes/constants/routes";

export const logoMap = {
  purchase: PurchaseIcon,
  shop: ReferralsIcon,
  linkIds: LinkIdsIcon,
};

export const HOME_OPTIONS_EMPLOYEE = [
  {
    title: "Purchases",
    url: ROUTES_URL.purchases.index,
    logo: "purchase" as HomeOptionsLogoKey,
  },
  {
    title: "Link IDs",
    url: ROUTES_URL.memberLinkedIds.index,
    logo: "linkIds" as HomeOptionsLogoKey,
  },
];

// TODO: refactor home options for payor, including "useInitAuthuser" file

export const HOME_OPTIONS_PAYOR_PRINCIPAL = [
  {
    title: "View Your Verified IDs",
    url: ROUTES_URL.memberLinkedIds.index,
    logo: IdCard,
  },
  {
    title: "View Your Dependent IDs",
    url: ROUTES_URL.memberLinkedIds.index,
    logo: DependentCard,
  },
  {
    title: "View Your Profile",
    url: ROUTES_URL.profile.index,
    logo: Profile,
  },
];
  
export const HOME_OPTIONS_PAYOR_DEPENDENT = [
  {
    title: "View Your Verified IDs",
    url: ROUTES_URL.memberLinkedIds.index,
    logo: IdCard,
  },
  {
    title: "View Your Other IDs",
    url: ROUTES_URL.memberLinkedIds.index,
    logo: DependentCard,
  },
  {
    title: "View Your Profile",
    url: ROUTES_URL.profile.index,
    logo: Profile,
  },
];
  
export const HOME_OPTIONS_PAYOR_SUBDOMAIN = [
  {
    title: "Request Reimbursement",
    url: ROUTES_URL.reimbursement.request,
    logo: ReimbursementIcon,
    logoDisabled: ReimbursementIconDisabled,
  },
  {
    title: "Request LOA",
    url: ROUTES_URL.loa.request,
    logo: LoaIcon,
    logoDisabled: LoaIconDisabled,
  },
  {
    title: "Link IDs",
    url: ROUTES_URL.memberLinkedIds.index,
    logo: LinkIdIcon,
  },
];
  
export const HOME_OPTIONS_PAYOR_SUBDOMAIN_OONA = [
  {
    title: "Request Reimbursement",
    url: ROUTES_URL.reimbursement.request,
    logo: ReimbursementIcon,
    logoDisabled: ReimbursementIconDisabled,
  },
  {
    title: "Request LOA",
    url: ROUTES_URL.loa.request,
    logo: LoaIcon,
    logoDisabled: LoaIconDisabled,
  },
  {
    title: "Submit Other Claims",
    url: ROUTES_URL.external.submitOtherClaims,
    logo: LoaIcon,
    logoDisabled: LoaIconDisabled,
  },
  {
    title: "Link IDs",
    url: ROUTES_URL.memberLinkedIds.index,
    logo: LinkIdIcon,
  },
];

export const getEmployeeAllowedUrls = (canRefer: boolean) => {
  const urls = [...EMPLOYEE_ALLOWED_URLS];
  
  if (canRefer) {
    urls.push(
      ROUTES_URL.shop.index,
      ROUTES_URL.shop.viewBrand,
      ROUTES_URL.shop.viewProduct,
      ROUTES_URL.shop.bag,
      ROUTES_URL.shop.historyViewDetails,
      ROUTES_URL.shop.transactionDetails,
      ROUTES_URL.shop.checkout,
      ROUTES_URL.shop.paymentSuccess
    );
  }
  
  return urls;
};

export const getEmployeeAllowedOptions = (canRefer: boolean) => {
  const options = [...HOME_OPTIONS_EMPLOYEE];

  if (canRefer) {
    options.unshift({
      title: "Shop",
      url: ROUTES_URL.shop.index,
      logo: "shop" as HomeOptionsLogoKey,
    });
  }
  
  return options;
};
