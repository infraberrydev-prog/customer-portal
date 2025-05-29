export interface iLoaMemberDetails {
  id: number;
  firstName: string;
  lastName: string;
  middleName: string;
  suffix?: string | null;
  accountType: "Principal" | "Dependent";
  cardNumber: string;
  organizationName: string;
  mobileNumber: string;
  emailAddress: string;
}

export const dummyMemberDetails: iLoaMemberDetails[] = [
  {
    id: 1,
    firstName: "Juan",
    lastName: "Dela Cruz",
    middleName: "Santos",
    suffix: null,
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
    accountType: "Dependent",
    cardNumber: "3245 2359 8284 8233",
    organizationName: "Global Corp",
    mobileNumber: "+63 918 765 4321",
    emailAddress: "asantos@gmail.com",
  },
];

interface ConfirmMemberDetailsFieldConfig {
  keyText: string;
  field: keyof iLoaMemberDetails;
  group?: "special";
}

export const MEMBER_FIELDS: ConfirmMemberDetailsFieldConfig[] = [
  { keyText: "First Name", field: "firstName" },
  { keyText: "Last Name", field: "lastName" },
  { keyText: "Middle Name", field: "middleName", group: "special" },
  { keyText: "Extension / Suffix", field: "suffix", group: "special" },
  { keyText: "Account Type", field: "accountType" },
  { keyText: "HMO Card Number", field: "cardNumber" },
  { keyText: "Organization Name", field: "organizationName" },
  { keyText: "Mobile Number", field: "mobileNumber" },
  { keyText: "Email Address", field: "emailAddress" },
];

export interface LoaType {
  title: string;
  value: string;
  description?: string;
}

export const LOA_TYPES: LoaType[] = [
  {
    title: "Consultation (OP)",
    value: "op_consult",
    description: "Consultation, etc.",
  },
  {
    title: "Laboratory / Diagnostics (OP)",
    value: "op_lab",
    description: "Laboratory tests, etc.",
  },
  {
    title: "Inpatient (IP)",
    value: "ip",
    description: "Surgery, room and board, etc.",
  },
  {
    title: "Optical",
    value: "optical",
    description: "Eye examination, prescription glasses, etc.",
  },
  {
    title: "Maternity",
    value: "maternity",
    description: "Pre-natal checkups, delivery, etc.",
  },
  {
    title: "Dental",
    value: "dental",
    description: "Tooth extraction, cleaning, fillings, etc.",
  },
];

export const HOSPITAL_DUMMY = [
  { id: 1, name: "Quezon City General Hospital" },
  { id: 2, name: "Manila Doctors Hospital" },
  { id: 3, name: "Makati Medical Center" },
];

export const SPECIALIZATION_DUMMY = [
  { id: 1, name: "Internal Medicine" },
  { id: 2, name: "Pedia" },
  { id: 3, name: "Emergency" },
  { id: 4, name: "Surgery" },
];

export const DOCTOR_DUMMY = [
  { id: 1, name: "Dr. Jacob Trinidad" },
  { id: 2, name: "Dr. Strange" },
  { id: 3, name: "Dra. Vicki Belo" },
  { id: 4, name: "Dr. Doom" },
];
