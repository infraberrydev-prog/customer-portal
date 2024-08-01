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
  },
  healthCredits: {
    index: "/health-credits",
  },
  healthGoals: {
    index: "/health-goals",
  },
  products: {
    index: "/products",
  },
  profile: {
    index: "/profile",
  },
  authentication: {
    index: "/authentication",
  },
  notAllowed: "/403",
  logIn: "/login",
  logInOtp: "/login/otp",
  notFound: "/404",
};

export default ROUTES_URL;
