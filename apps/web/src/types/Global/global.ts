export interface BreadcrumbsItem {
  text: string;
  url: string;
}

export interface iApiResponse<T = unknown> {
  status: {
    success: boolean;
    message: string;
  };
  data: T;
  meta?: ResponseMetaData;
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
