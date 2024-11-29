import { PageView } from "./global";

export const PAGE_VIEW_CONFIG = {
  hr: "hr",
  employee: "employee",
} satisfies { [x: string]: PageView };

export type GenderType = "M" | "F";

// we chose mapped object because the display texts might change
export const GENDER_MAP: {
  [id: string]: string;
} = {
  male: "Male",
  female: "Female",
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
};

export interface iStaticOptions {
  value: string;
  key: string;
  label: string;
}
