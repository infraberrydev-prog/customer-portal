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
