export interface iMemberInfoDetails {
  id: number;
  firstName: string;
  lastName: string;
  middleName: string;
  suffix?: string | null;
  gender: string;
  birthDate: string;
}

export interface iCardInfoDetails {
  policyNo: number;
  cardNumber: string;
  plan: string;
  accountType: "Principal" | "Dependent" | "Dependent (Minor)";
  organizationName?: string;
  mobileNumber: string;
  emailAddress: string;
  maternity?: 'N' | 'Y';
  minor?:'N' | 'Y';
}

export interface iLoaMemberDetails extends iMemberInfoDetails, iCardInfoDetails {}

export interface Person {
  id: number;
  name: string;
  type: string;
  plan: string;
}

export const Person: Person[] = [
  {
    id: 1,
    name: "Irapohl S. Cruz Jr.",
    type: "Principal",
    plan: "Gold Dollar",
  },
  {
    id: 2,
    name: "Maria C. Garcia",
    type: "Principal",
    plan: "Silver Peso",
  },
  {
    id: 3,
    name: "Antonita R. Santos",
    type: "Dependent (Minor)",
    plan: "Platinum Dollar",
  },
  {
    id: 4,
    name: "Ruel Z. Reyes",
    type: "Dependent",
    plan: "Platinum Dollar",
  },
];

export const dummyMemberDetails: iLoaMemberDetails[] = [
  {
    id: 1,
    firstName: "Irapohl",
    middleName: "Santos",
    lastName: "Cruz",
    suffix: "Jr.",
    gender: "Male",
    birthDate: "01-JAN-1990",
    policyNo: 121250500001,
    cardNumber: "3245 2359 8284 8231",
    plan: "Gold Dollar",
    accountType: "Principal",
    organizationName: "FX Manufacturing",
    mobileNumber: "+63 934 255 5234",
    emailAddress: "jsantos@gmail.com",
    maternity: 'N',
    minor: 'N',
  },
  {
    id: 2,
    firstName: "Maria",
    middleName: "Cruz",
    lastName: "Garcia",
    suffix: null,
    gender: "Female",
    birthDate: "01-JAN-2000",
    policyNo: 121250500002,
    cardNumber: "3245 2359 8284 8232",
    plan: "Silver Peso",
    accountType: "Principal",
    organizationName: "Tech Solutions Inc",
    mobileNumber: "+63 945 123 4567",
    emailAddress: "mgarcia@gmail.com",
    maternity: 'Y',
    minor: 'N',
  },
  {
    id: 3,
    firstName: "Antonita",
    middleName: "Reyes",
    lastName: "Santos",
    suffix: null,
    gender: "Female",
    birthDate: "01-JAN-2010",
    policyNo: 121250500003,
    cardNumber: "3245 2359 8284 8233",
    plan: "Platinum Dollar",
    accountType: "Dependent (Minor)",
    organizationName: "Global Corp",
    mobileNumber: "+63 918 765 4321",
    emailAddress: "asantos@gmail.com",
    maternity: 'N',
    minor: 'Y',
  },
  {
    id: 4,
    firstName: "Ruel",
    middleName: "Zanjoe",
    lastName: "Reyes",
    suffix: null,
    gender: "Male",
    birthDate: "01-JAN-1920",
    policyNo: 121250500003,
    cardNumber: "3245 2359 8284 8234",
    plan: "Platinum Dollar",
    accountType: "Dependent",
    organizationName: "Global Corp Inc.",
    mobileNumber: "+63 918 765 4366",
    emailAddress: "rreyes@gmail.com",
    maternity: 'N',
    minor: 'N',
  },
];

interface ConfirmMemberDetailsFieldConfig {
  keyText: string;
  field: keyof iLoaMemberDetails;
  group?: "special";
}

export const MEMBER_FIELDS: ConfirmMemberDetailsFieldConfig[] = [
  { keyText: "First Name", field: "firstName" },
  { keyText: "Middle Name", field: "middleName"},
  { keyText: "Last Name", field: "lastName" },
  { keyText: "Extension / Suffix", field: "suffix", group: "special" },
  { keyText: "Gender", field: "gender", group: "special"},
  { keyText: "Date of Birth", field: "birthDate" }
];

export const CARD_FIELDS: ConfirmMemberDetailsFieldConfig[] = [
  { keyText: "Policy Number", field: "policyNo" },
  { keyText: "HMO Card Number", field: "cardNumber" },
  { keyText: "Plan", field: "plan" },
  { keyText: "Account Type", field: "accountType" },
  { keyText: "Mobile Number", field: "mobileNumber" },
  { keyText: "Email Address", field: "emailAddress" }
];

export interface LoaType {
  title: string;
  value?: string;
  description?: string;
}

export const LOA_TYPES: LoaType[] = [
  {
    title: "Procedure",
    value: "procedure",
    description: "Laboratory, diagnostics, and other procedures",
  },
  {
    title: "Consultation",
    value: "consultation",
    description: "Clinical assessment and care planning",
  },
  {
    title: "Maternity",
    value: "maternity",
    description: "Pre-natal and post-natal consultation",
  },
  // {
  //   title: "Optical",
  //   value: "optical",
  //   description: "Eye examination, prescription glasses, etc.",
  // },
  // {
  //   title: "Maternity",
  //   value: "maternity",
  //   description: "Pre-natal checkups, delivery, etc.",
  // },
  // {
  //   title: "Dental",
  //   value: "dental",
  //   description: "Tooth extraction, cleaning, fillings, etc.",
  // },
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

export const PROCEDURE_DUMMY = [
  { id: 1, name: "Laboratory Tests" },
  { id: 2, name: "Pedia Tests" },
  { id: 3, name: "Mic Tests" },
];

export const PHYSICIAN_DUMMY = [
  { id: 1, name: "Dr. Jacob Trinidad" },
  { id: 2, name: "Dr. Strange" },
  { id: 3, name: "Dra. Vicki Belo" },
  { id: 4, name: "Dr. Doom" },
];
