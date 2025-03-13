interface iAuditDetails {
  [key: string]: string;
}

export interface iAuditTrailViewTable {
  id: number;
  name: string;
  email: string;
  entity_email: string;
  module: string;
  action: string;
  column_name: string[];
  mobile: string;
  download_link: string;
  entity_name: string;
  ip_address: string;
  timestamp: string;
  new_value: iAuditDetails;
  old_value: iAuditDetails;
}

export interface iAuditTrailDetailsTable {
  id: number;
  formField: string;
  oldValue: string | null;
  newValue: string | null;
}
