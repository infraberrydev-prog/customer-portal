import { DependentStatus, DependentType } from "../User/users";
import { iGenericLookUpObj, PageView } from "./global";

// we chose mapped object because the display texts might change
export const PAGE_VIEW_CONFIG = {
  hr: "hr", // todo: hr --> meaning admin access / screens
  employee: "employee",
} satisfies { [x: string]: PageView };

export const KIOSK_S3_PREFIX = {
  faceBioPhoto: "faceBioPhoto",
  eSigPhoto: "eSigPhoto",
};

export type GenderType = "M" | "F";

export type CivilStatusType = "S" | "M" | "W" | "A" | "D";

export type MemberAccountType = "L" | "C";

export type NationalityType = "F" | "N";

export type MemberStatusType = "VP" | "E" | "A" | "D" | "I";

export type KppMemberType = "MEMBER" | "DEPENDENT";

export type KppRegistrationType = "NEW" | "TRANSFER";

export type MemberBioType = "F" | "E";

export type MemberPlanStatusType = "S" | "C" | "W" | "A" | "E";

export const CUSTOMER_PORTAL_S3_PREFIX = {
  batchUploadLogs: "batchUploadLogs",
  linkedIds: "linkedIds",
};

export const MEMBER_BIO_TYPE_CONFIG: Record<
  "faceBio" | "eSign",
  MemberBioType
> = {
  faceBio: "F",
  eSign: "E",
};

// Member Status Map
export const MEMBER_ACCOUNT_TYPE: Record<MemberAccountType, string> = {
  L: "LGU",
  C: "Company",
};

export const MEMBER_ACCOUNT_TYPE_CONFIG: Record<
  MemberAccountType,
  {
    id: MemberAccountType;
    name: string;
  }
> = {
  L: {
    id: "L",
    name: "LGU",
  },
  C: {
    id: "C",
    name: "Company",
  },
};

// Member Status Map
export const MEMBER_STATUS_MAP: Record<MemberStatusType, iGenericLookUpObj> = {
  VP: { code: "VP", description: "Verified Person" },
  E: { code: "E", description: "Enrolled" },
  A: { code: "A", description: "Active" },
  D: { code: "D", description: "Deactivated" },
  I: { code: "I", description: "Inactive" },
};

export const MEMBER_STATUS_CONFIG: Record<
  MemberStatusType,
  {
    id: MemberStatusType;
    name: string;
  }
> = {
  A: {
    id: "A",
    name: "Active",
  },
  I: {
    id: "I",
    name: "Inactive",
  },
  E: {
    id: "E",
    name: "Enrolled",
  },
  D: {
    id: "D",
    name: "Deactivated",
  },
  VP: {
    id: "A",
    name: "Verified Person",
  },
};

// Civil Status Map
export const CIVIL_STATUS_MAP: Record<CivilStatusType, string> = {
  S: "Single",
  M: "Married",
  W: "Widowed",
  A: "Anulled",
  D: "Divorced",
};

// Gender Map
export const GENDER_MAP: Record<GenderType, string> = {
  M: "Male",
  F: "Female",
};

// Gender Config
export const GENDER_CONFIG: Record<
  GenderType,
  {
    id: GenderType;
    name: string;
  }
> = {
  M: {
    id: "M",
    name: "Male",
  },
  F: {
    id: "F",
    name: "Female",
  },
};

export type NationalIDType = "personalInfo" | "nationalIdQr";

export const VERIFY_NATIONAL_ID_TYPE_CONFIG: {
  [id: string]: {
    id: NationalIDType;
    name: string;
  };
} = {
  personalInfo: {
    id: "personalInfo",
    name: "Personal Info",
  },
  nationalIdQr: {
    id: "nationalIdQr",
    name: "National ID QR",
  },
};

// NOTE: Temporarily removed national ID. TODO: Uncomment this when National ID is decided.
// export type verifyIdsType = "nationalId" | "philHealthId";
export type verifyIdsType = "philHealthId";

export const VERIFY_IDS_CONFIG: Record<
  verifyIdsType,
  {
    id: string;
    name: string;
  }
> = {
  // NOTE: Temporarily removed national ID. TODO: Uncomment this when National ID is decided.
  // nationalId: {
  //   id: "NI",
  //   name: "National ID",
  // },
  philHealthId: {
    id: "PHI",
    name: "PhilHealth ID",
  },
};

export type validIdsType =
  | "DL"
  | "GEC"
  | "IBP"
  | "NCDA"
  | "P"
  | "PID"
  | "PRC"
  | "SID"
  | "SCID"
  | "SSS"
  | "UID"
  | "VID"
  | "HMO";

export const VALID_IDS_CONFIG: Record<
  validIdsType,
  {
    id: string;
    name: string;
  }
> = {
  SSS: {
    id: "SSS",
    name: "SSS Card",
  },
  GEC: {
    id: "GEC",
    name: "GSIS e-Card",
  },
  UID: {
    id: "UID",
    name: "UMID ID",
  },
  HMO: {
    id: "HMO",
    name: "HMO ID",
  },
  DL: {
    id: "DL",
    name: "Driver's License",
  },
  IBP: {
    id: "IBP",
    name: "Integrated Bar of the Philippines",
  },
  NCDA: {
    id: "NCDA",
    name: "NCDA",
  },
  P: {
    id: "P",
    name: "Passport",
  },
  PID: {
    id: "PID",
    name: "Postal ID",
  },
  PRC: {
    id: "PRC",
    name: "PRC ID",
  },
  SID: {
    id: "SID",
    name: "School ID",
  },
  SCID: {
    id: "SCID",
    name: "Senior Citizen ID",
  },
  VID: {
    id: "VID",
    name: "Voter's ID",
  },
};

// we chose mapped object because the display texts might change
export const MEMBER_TYPE_MAP: Record<KppMemberType, string> = {
  MEMBER: "Member",
  DEPENDENT: "Dependent",
};

// Member Type Config
export const KPP_MEMBER_TYPE_CONFIG: Record<
  KppMemberType,
  {
    id: KppMemberType;
    name: string;
  }
> = {
  MEMBER: {
    id: "MEMBER",
    name: "Member",
  },
  DEPENDENT: {
    id: "DEPENDENT",
    name: "Dependent",
  },
};

// Registration Type Map
export const REGISTRATION_TYPE_MAP: Record<KppRegistrationType, string> = {
  NEW: "New Registration of KPP",
  TRANSFER: "Transfer of KPP",
};

// Registration Type Config
export const KPP_REGISTRATION_TYPE_CONFIG: Record<
  KppRegistrationType,
  {
    id: KppRegistrationType;
    name: string;
  }
> = {
  NEW: {
    id: "NEW",
    name: "New Registration of KPP",
  },
  TRANSFER: {
    id: "TRANSFER",
    name: "Transfer of KPP",
  },
};

// Dependent Type Map
export const DEPENDENT_TYPE_MAP: Record<DependentType, string> = {
  MINOR: "Minor",
};

// Dependent Type Config
export const DEPENDENT_TYPE_CONFIG: Record<
  DependentType,
  {
    id: DependentType;
    name: string;
  }
> = {
  MINOR: {
    id: "MINOR",
    name: "Minor",
  },
};

// Dependent Status Map
export const DEPENDENT_STATUS_MAP: Record<DependentStatus, string> = {
  PENDING: "Pending",
  VERIFIED: "Verified",
};

// Dependent Status Config
export const DEPENDENT_STATUS_CONFIG: Record<
  DependentStatus,
  {
    id: DependentStatus;
    name: string;
  }
> = {
  PENDING: {
    id: "PENDING",
    name: "Pending",
  },
  VERIFIED: {
    id: "VERIFIED",
    name: "Verified",
  },
};

// Civil Status Config
export const CIVIL_STATUS_CONFIG: Record<
  CivilStatusType,
  {
    id: CivilStatusType;
    name: string;
  }
> = {
  S: {
    id: "S",
    name: "Single",
  },
  M: {
    id: "M",
    name: "Married",
  },
  W: {
    id: "W",
    name: "Widowed",
  },
  A: {
    id: "A",
    name: "Anulled",
  },
  D: {
    id: "D",
    name: "Divorced",
  },
};

// nationality  Config
export const NATIONALITY_CONFIG: Record<
  NationalityType,
  {
    id: NationalityType;
    name: string;
  }
> = {
  F: {
    id: "F",
    name: "Filipino",
  },
  N: {
    id: "N",
    name: "Non Filipino",
  },
};

// iStaticOptions Interface
export interface iStaticOptions {
  value: string;
  key: string;
  label: string;
}

export const SUB_DOMAINS_SLUGS_CONFIG = {
  aiaInsurance: "aia-customer",
  bpiAiaInsurance: "bpi-aia", // to change to "bpi-aia-customer"
  oonaInsurance: "oona",
  slGrepaInsurance: "sunlife-grepa-financials",
  manulifeInsurance: "manulife",
  pcrossInsurance: "pacific-cross",
  myhealthProvider: "myhealth",
};

// Member Policy Status Map
export const MEMBER_PLAN_STATUS: Record<string, MemberPlanStatusType> = {
  ACTIVE: "A", // Not official status from DB (used in order to group the plans based on their status)
  UNDER_WINDOW_PERIOD: "W", // Not official status from DB (used in order to group the plans based on their status)
  SUSPENDED: "S",
  CANCELLED: "C",
  EXPIRED: "E", // Not official status from DB (used in order to group the plans based on their status)
};

export const APP_URL = import.meta.env.VITE_APP_URL;

// Subdomain
export const PAYORS: Record<string, iGenericLookUpObj<string>> = {
  oona: {
    code: "OONA",
    description: "OONA",
  },
  aia: {
    code: "AIA",
    description: "AIA",
  },
  "sunlife-grepa-financials": {
    code: "SUNLIFE",
    description: "SUNLIFE",
  },
  manulife: {
    code: "MANULIFE",
    description: "MANULIFE",
  },
  "pacific-cross": {
    code: "PCROSS",
    description: "PCROSS",
  },
};

// Subdomain
export const PROVIDERS: Record<string, iGenericLookUpObj<string>> = {
  [SUB_DOMAINS_SLUGS_CONFIG.myhealthProvider]: {
    code: "MYH",
    description: "MyHealth",
  },
};

export const SUBDOMAINS: Record<string, iGenericLookUpObj<string>> = {
  ...PAYORS,
  ...PROVIDERS,
};

// Debugging
export const DEBUG_SUBDOMAIN = import.meta.env.VITE_DEBUG_SUBDOMAIN;
