export interface BreadcrumbsItem {
  text: string;
  url: string;
}

export type ConsentModuleType =
  | "linkanid"
  | "verifyid"
  | "employeemanagement"
  | "kppregistration"
  | "customerregistration";

export interface iFormSearchDropdownProps {
  value: string | number | undefined;
  label: string;
  key?: string;
  imgUrl?: string;
  disabled?: boolean;
}

export interface iApiResponse<T = unknown> {
  status: {
    success: boolean;
    message: string;
  };
  data: T;
  meta?: ResponseMetaData;
  error?: string;
  message?: string;
  statusCode?: string;
}

export interface iSideMenuItem {
  url: string;
  text: string;
  icon: React.ReactNode;
  hidden?: boolean;
  disabled?: boolean;
}

export interface iGenericLookUpObj<T = unknown> {
  code: T;
  description: string;
}

export interface iParams {
  searchValue?: string;
  pageNumber?: number;
  displayPerPage?: number;
  sortBy?: string;
  orderBy?: string;
  dateFrom?: string;
  dateTo?: string;
}
export interface iServicePayload {
  params?: iParams;
}
export type PageView = "hr" | "employee";
export interface ResponseMetaData {
  page: number;
  totalNumber: number;
  totalPages: number;
  displayPage: number;
}

export interface MNDeviceInfo {
  platform: string; // OS Name (Windows, macOS, iOS, Android)
  osVersion: string; // OS Version (10, 11, 12, etc.)
  browser: string; // Browser Name (Chrome, Safari, Firefox)
  browserVersion: string; // Browser Version (117.0.5938.132)
  deviceType: string;
  deviceModel: string;
  deviceVendor: string;
  cpu: string; // CPU Architecture (arm64, x86)
  userAgent: string; // Full User-Agent String
}

export interface iAppConfigSettings {
  subdomain: string;
  code: string;
  profileSettings: iConfigProfileSettings;
}

export interface iConfigProfileSettings {
  logoUrl: string;
  webBannerUrl: string;
  mobileBannerUrl: string;
}

export interface iExclusionFields {
  motherMaidenName?: boolean;
  mobileNumber?: boolean;
  placeOfBirthCountry?: boolean;
  placeOfBirthProvince?: boolean;
  placeOfBirthCity?: boolean;
}

export type HomeOptionsLogoKey = "purchase" | "linkIds" | "shop";
export interface HomeOption {
  title: string;
  url: string;
  logo: HomeOptionsLogoKey;
}