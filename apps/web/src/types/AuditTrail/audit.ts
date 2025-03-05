export interface ResponseAudits {
  name: string;
  email: string;
  module: string;
  action: string;
  column_name: string;
  download_link: string;
  entity_name: string;
  ip_address: string;
  timestamp: string;
  new_value: string;
  old_value: string;
}

export interface iAuditTrailViewTable {
  auditDetailsId: string;
  name: string;
  user: string;
  info: string;
  email: string;
  module: string;
  action: string;
  column_name: string;
  download_link: string;
  entity_name: string;
  ip_address: string;
  timestamp: string;
  new_value: string;
  old_value: string;
}

export interface iAuditTrailDetailsTable {
  id: number;
  formField: string;
  oldValue: string | null;
  newValue: string | null;
}
