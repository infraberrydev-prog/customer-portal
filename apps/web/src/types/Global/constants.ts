import { DependentStatus, DependentType } from "../User/users";
import { PageView } from "./global";

// we chose mapped object because the display texts might change
export const PAGE_VIEW_CONFIG = {
  hr: "hr",
  employee: "employee",
} satisfies { [x: string]: PageView };

export type GenderType = "M" | "F" | "O";

export type CivilStatusType =
  | "single"
  | "married"
  | "widowed"
  | "seperated"
  | "divorced";

export const CIVIL_STATUS_MAP: {
  [id: string]: string;
} = {
  single: "Single",
  married: "Married",
  widowed: "Widowed",
  seperated: "Seperated",
  divorced: "Divorced",
};

export const GENDER_MAP: {
  [id: string]: string;
} = {
  M: "Male",
  F: "Female",
  O: "Others",
};

export const GENDER_CONFIG: {
  [id: string]: {
    id: GenderType;
    name: string;
  };
} = {
  M: {
    id: "M",
    name: "Male",
  },
  F: {
    id: "F",
    name: "Female",
  },
  O: {
    id: "O",
    name: "Others",
  },
};

export type KppMemberType = "MEMBER" | "DEPENDENT";

// we chose mapped object because the display texts might change
export const MEMBER_TYPE_MAP: {
  [id: string]: string;
} = {
  MEMBER: "Member",
  DEPENDENT: "Dependent",
};

export const KPP_MEMBER_TYPE_CONFIG: {
  [id: string]: {
    id: KppMemberType;
    name: string;
  };
} = {
  MEMBER: {
    id: "MEMBER",
    name: "Member",
  },
  DEPENDENT: {
    id: "DEPENDENT",
    name: "Dependent",
  },
};

export type KppRegistrationType = "NEW" | "TRANSFER";

// we chose mapped object because the display texts might change
export const REGISTRATION_TYPE_MAP: {
  [id: string]: string;
} = {
  NEW: "New Registration of KPP",
  TRANSFER: "Transfer of KPP",
};

export const KPP_REGISTRATION_TYPE_CONFIG: {
  [id: string]: {
    id: KppRegistrationType;
    name: string;
  };
} = {
  NEW: {
    id: "NEW",
    name: "New Registration of KPP",
  },
  TRANSFER: {
    id: "TRANSFER",
    name: "Transfer of KPP",
  },
};

export interface iStaticOptions {
  value: string;
  key: string;
  label: string;
}

export const DEPENDENT_TYPE_MAP: {
  [id: string]: string;
} = {
  MINOR: "Minor",
};

export const DEPENDENT_TYPE_CONFIG: {
  [id: string]: {
    id: DependentType;
    name: string;
  };
} = {
  MINOR: {
    id: "MINOR",
    name: "Minor",
  },
};

export const DEPENDENT_STATUS_MAP: {
  [id: string]: string;
} = {
  PENDING: "Pending",
  VERIFIED: "Verified",
};

export const DEPENDENT_STATUS_CONFIG: {
  [id: string]: {
    id: DependentStatus;
    name: string;
  };
} = {
  PENDING: {
    id: "PENDING",
    name: "Pending",
  },
  VERIFIED: {
    id: "VERIFIED",
    name: "Verified",
  },
};

export const CIVIL_STATUS_CONFIG: {
  [id: string]: {
    id: string;
    name: string;
  };
} = {
  single: {
    id: "single",
    name: "Single",
  },
  married: {
    id: "married",
    name: "Married",
  },
  widowed: {
    id: "widowed",
    name: "Widowed",
  },
  seperated: {
    id: "seperated",
    name: "Seperated",
  },
  divorced: {
    id: "divorced",
    name: "Divorced",
  },
};
