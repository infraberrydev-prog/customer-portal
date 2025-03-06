export interface iAuditTrailViewTable {
  auditDetailsId: number;
  name: string;
  email: string;
  module: string;
  action: string;
  column_name: string;
  mobile: string;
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
