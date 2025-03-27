const MAIN_WEB_URL = import.meta.env.VITE_MAIN_WEB_URL;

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
  memberManagement: {
    index: "/member-management",
    addMember: "/member-management/add",
    viewMember: "/member-management/details/:id", // id is static for now
  },
  auditTrail: {
    index: "/audit-trail",
    details: "/audit-trail/details/:id", // note: should use the params :id, not id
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
  healthConfig: {
    index: "/health-configuration",
    setup: "/health-configuration/setup",
  },
  accounts: {
    index: "/accounts",
    accountDetails: "/accounts/id",
  },
  companyProfile: {
    index: "/company-profile",
  },
  authentication: {
    index: "/authentication",
  },
  member: {
    index: "/sign-up/member/kpp",
    certificate: "/member-certificate/:id",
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
};

export default ROUTES_URL;
