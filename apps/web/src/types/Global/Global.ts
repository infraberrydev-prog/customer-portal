export interface BreadcrumbsItem {
  text: string;
  url: string;
}

export interface iParams {
  searchValue: string;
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
