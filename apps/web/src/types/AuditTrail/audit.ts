export interface ResponseAudits {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  module: string;
  action: string;
  info: string;
  ip: string;
  date: string;
  auditDetailsId?: number;
}

export interface iAuditTrailViewTable {
  id: number;
  user: string;
  module: string;
  action: string;
  info: string;
  ip: string;
  date: string;
  auditDetailsId?: number;
}

export interface iAuditTrailDetailsTable {
  id: number;
  formField: string;
  oldValue: string | null;
  newValue: string | null;
}
