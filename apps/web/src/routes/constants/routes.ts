export const MAIN_WEB_URL = import.meta.env.VITE_MAIN_WEB_URL;

const ROUTES_URL = {
  landing: {
    index: MAIN_WEB_URL,
    ourStory: MAIN_WEB_URL + "our-story",
    termsAndConditions: MAIN_WEB_URL + "terms-and-conditions",
    privacyPolicy: MAIN_WEB_URL + "privacy-policy",
    healthContent: MAIN_WEB_URL + "health-content",
    merchant: MAIN_WEB_URL + "partner/merchant",
    customer: MAIN_WEB_URL + "partner/customer",
    beneficiaries: MAIN_WEB_URL + "partner/beneficiaries",
    contactUs: MAIN_WEB_URL + "contact-us",
  },
  home: {
    index: "/home",
    transactionDetails: "/home/id", // static
  },
  konsultaProfile: {
    index: "/konsulta-profile",
  },
  healthCredits: {
    index: "/health-credits",
    disburse: "/health-credits/disburse",
  },
  healthGoals: {
    index: "/health-goals",
    addHealthGoal: "/health-goals/add",
    viewHealthGoal: "/health-goals/view/id", // id is static for now
  },
  products: {
    index: "/products",
  },
  profile: {
    index: "/profile",
  },
  memberLinkedIds: {
    index: "/member-linked-ids",
    linkAnId: "/member-linked-ids/add",
    editAnId: "/member-linked-ids/edit",
    verifyAnId: "/member-linked-ids/verify",
  },
  authentication: {
    index: "/authentication",
  },
  member: {
    index: "/sign-up/member/kpp",
    certificate: "/member-certificate/:id",
  },
  account: {
    verify: "/account/verify",
    setup: "/account/profile-setup",
    cancelSetup: "/account/cancel-setup",
    completedSetup: "/account/completed-setup",
  },
  loa: {
    request: "/loa/request",
    view: "/loa/view",
    viewDetails: "/loa/view/details/:id",
  },
  reimbursement: {
    request: "/reimbursement/request",
    view: "/reimbursement/view",
    viewDetails: "/reimbursement/view/details/:id",
  },
  shop: {
    index: "/shop",
    viewBrand: "/shop/brand/:id",
    viewProduct: "/shop/:id1/:id2",
    bag: "/shop/view-bag",
    historyViewDetails: "/shop/history/view/details/:id",
    transactionDetails: "/shop/transaction-details/:id",
    checkout: "/shop/checkout",
    paymentSuccess: "/shop/payment-success",

    // Landing
    redeemVoucher: "/shop/redeem-voucher/:code/:catalogId",
  },
  purchases: {
    index: "/purchases",
    active: "/purchases/active",
    expired: "/purchases/expired",
    viewPurchase: "/purchases/:id",
  },
  create: {
    setup: "/create-account/setup",
    completedSetup: "/create-account/completed-setup",
  },
  notAllowed: "/403",
  signUp: "/sign-up",
  logIn: "/login",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password/:token",
  loginCredentials: "/login-credentials",
  setPassword: "/set-password/:token",
  logInOtp: "/login/otp",
  notFound: "/404",
  idFullDetails: "/id-full-details/:dependentToken/:cardNo",
  external: {
    submitOtherClaims: "https://myoona.ph/claim/make-a-claim/",
  },
};

export default ROUTES_URL;
