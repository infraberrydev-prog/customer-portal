export interface iReimbursementDetails {
  memberName: string;
  accountType: string;
  claimNumber: string;
  claimType: string;
  amount: string;
  dateOfRequest: string;
  dateOfAvailment: string;
  status: string;
}

export interface iReimbursementMeta {
  page: number;
  totalNumber: number;
  totalPages: number;
  displayPage: number;
}

export interface iReimbursementList {
  reimbursementId: string;
  memberName: string;
  accountType: string;
  claimType: string;
  claimNumber: string;
  dateOfRequest: string;
  dateOfAvailment: string;
  status: string;
  amount: number;
}

export interface iReimbursementResponse {
  data: iReimbursementList[];
  meta: iReimbursementMeta;
}

export interface ReimbursementTypeResponse {
  name: string;
  description: string;
}
