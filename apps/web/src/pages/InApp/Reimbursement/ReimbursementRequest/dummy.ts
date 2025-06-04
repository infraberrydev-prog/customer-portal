export interface iReimbursementMemberDetails {
  id: number;
  firstName: string;
  lastName: string;
  middleName: string;
  suffix?: string | null;
  gender: string;
  birthDate: string;
  policyNumber: string;
  accountType: "Principal" | "Dependent";
  cardNumber: string;
  organizationName: string;
  mobileNumber: string;
  emailAddress: string;
}

export const dummyMemberDetails: iReimbursementMemberDetails[] = [
  {
    id: 1,
    firstName: "Juan",
    lastName: "Dela Cruz",
    middleName: "Santos",
    suffix: null,
    gender: "Male",
    birthDate: "01-JAN-1990",
    policyNumber: "121250500001",
    accountType: "Principal",
    cardNumber: "3245 2359 8284 8231",
    organizationName: "FX Manufacturing",
    mobileNumber: "+63 934 255 5234",
    emailAddress: "jsantos@gmail.com",
  },
  {
    id: 2,
    firstName: "Maria",
    lastName: "Garcia",
    middleName: "Cruz",
    suffix: "Jr",
    gender: "Female",
    birthDate: "01-DEC-1990",
    policyNumber: "121250510101",
    accountType: "Principal",
    cardNumber: "3245 2359 8284 8232",
    organizationName: "Tech Solutions Inc",
    mobileNumber: "+63 945 123 4567",
    emailAddress: "mgarcia@gmail.com",
  },
  {
    id: 3,
    firstName: "Antonio",
    lastName: "Santos",
    middleName: "Reyes",
    gender: "Male",
    birthDate: "01-JAN-2000",
    policyNumber: "121250501111",
    accountType: "Dependent",
    cardNumber: "3245 2359 8284 8233",
    organizationName: "Global Corp",
    mobileNumber: "+63 918 765 4321",
    emailAddress: "asantos@gmail.com",
  },
];

interface ConfirmMemberDetailsFieldConfig {
  keyText: string;
  field: keyof iReimbursementMemberDetails;
  group?: "member" | "card";
  row?: "yes" | "no";
}

export const MEMBER_FIELDS: ConfirmMemberDetailsFieldConfig[] = [
  { keyText: "First Name", field: "firstName", group: "member"},
  { keyText: "Last Name", field: "lastName",  group: "member"},
  { keyText: "Middle Name", field: "middleName", group: "member" },
  { keyText: "Extension / Suffix", field: "suffix", group: "member", row: "yes" },
  { keyText: "Gender", field: "gender", group: "member", row: "yes" },
  { keyText: "Date of Birth", field: "birthDate", group: "member"},
  { keyText: "Policy Number", field: "policyNumber", group: "card" },
  { keyText: "HMO Card Number", field: "cardNumber", group: "card" },
  { keyText: "Account Type", field: "accountType", group: "card" },
  { keyText: "Organization Name", field: "organizationName" },
  { keyText: "Mobile Number", field: "mobileNumber", group: "card" },
  { keyText: "Email Address", field: "emailAddress", group: "card" },
];

export interface ReimbursementType {
  title: string;
  value: string;
  description?: string;
}

export const Reimbursement_TYPES: ReimbursementType[] = [
  {
    title: "Outpatient (OP)",
    value: "op",
    description: "Consultation, laboratory tests, diagnostics, etc.",
  },
  {
    title: "Inpatient (IP)",
    value: "ip",
    description: "Surgery, room and board, etc.",
  },
  {
    title: "Pharmacy / Medicine",
    value: "medicine",
    description: "Prescription drugs, etc.",
  },
  {
    title: "Optical",
    value: "optical",
    description: "Eye examination, prescription glasses, etc.",
  },
  {
    title: "Dental",
    value: "dental",
    description: "Tooth extraction, cleaning, fillings, etc.",
  },
  {
    title: "Emergency",
    value: "emergency",
    description: "Medical evacuation, etc.",
  },
];

export const BANK_DUMMY = [
  { id: 1, key:"bk", name: "Banko Sentro" },
  { id: 2, key:"bm", name: "Banko Munisipyo" },
  { id: 3, key:"bdo", name: "Banko de Oro" },
];

