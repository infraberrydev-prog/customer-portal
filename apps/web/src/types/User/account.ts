export interface iAccountProfile {
  id: string;
  name: string;
  website: string;
  industry: string;
  accountType: string;
  accountTypeDescription: string;
  accountDetails: AccountDetails;
  address: Address;
  primaryContact: Contact;
  secondaryContact: Contact;
  uploadedDocuments: UploadedDocument[];
}

export interface AccountDetails {
  contactNumber: string;
  email: string;
  numberOfEmployees: string;
}

export interface Address {
  street: string;
  provinceCode: string;
  provinceName: string;
  cityMunicipalityCode: string;
  cityMunicipalityName: string;
  barangayCode: string;
  barangayName: string;
  zipCode: string;
}

export interface Contact {
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string;
  email: string;
  contactNumber: string;
  designation: string;
}

export interface UploadedDocument {
  type: "C" | "S" | "BIR" | "D" | "B";
  description: string;
  name: string;
  url: string;
  size: string;
}
