export interface iLoaDetails {
  memberName: string;
  accountType: string;
  claimType: string;
  claimNumber: string;
  dateOfRequest: string;
  status: string;
}

export interface Procedure {
  cpt_code: string;
  description: string;
}

export interface ProcedureResponse {
  success: boolean;
  message: string;
  data: Procedure[];
}
