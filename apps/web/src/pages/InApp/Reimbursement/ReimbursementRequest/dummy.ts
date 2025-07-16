export interface iReimbursementMemberDetails {
  id: number;
  firstName: string;
  middleName: string;
  lastName: string;
  suffix?: string | null;
  gender: string;
  birthDate: string;
  policyNumber: string;
  cardNumber: string;
  plan: {
    code: string;
    description: string;
    addOn: string;
  };
  accountType: "Principal" | "Dependent" | "Dependent (Minor)";
  mobileNumber: string;
  emailAddress: string;
}

// export const dummyMemberDetails: iReimbursementMemberDetails[] = [
//   {
//     id: 1,
//     firstName: "Juan",
//     middleName: "Santos",
//     lastName: "Dela Cruz",
//     suffix: "Jr.",
//     gender: "Male",
//     birthDate: "01-JAN-1990",
//     policyNumber: "121250500001",
//     cardNumber: "3245 2359 8284 8231",
//     planType: "Gold Dollar",
//     accountType: "Principal",
//     mobileNumber: "+63 934 255 5234",
//     emailAddress: "jsantos@gmail.com",
//   },
//   {
//     id: 2,
//     firstName: "Maria",
//     middleName: "Cruz",
//     lastName: "Garcia",
//     suffix: null,
//     gender: "Female",
//     birthDate: "01-DEC-1990",
//     policyNumber: "121250510101",
//     cardNumber: "3245 2359 8284 8232",
//     planType: "Silver Peso",
//     accountType: "Dependent",
//     mobileNumber: "+63 945 123 4567",
//     emailAddress: "mgarcia@gmail.com",
//   },
//   {
//     id: 3,
//     firstName: "Antonio",
//     middleName: "Reyes",
//     lastName: "Santos",
//     suffix: null,
//     gender: "Male",
//     birthDate: "01-JAN-2000",
//     policyNumber: "121250501111",
//     cardNumber: "3245 2359 8284 8233",
//     planType: "Platinum Dollar",
//     accountType: "Dependent (Minor)",
//     mobileNumber: "+63 918 765 4321",
//     emailAddress: "asantos@gmail.com",
//   },
// ];

interface ConfirmMemberDetailsFieldConfig {
  keyText: string;
  field: keyof iReimbursementMemberDetails;
  group?: "member" | "card";
  row?: "yes" | "no";
}

export const MEMBER_FIELDS: ConfirmMemberDetailsFieldConfig[] = [
  { keyText: "First Name", field: "firstName", group: "member" },
  { keyText: "Middle Name", field: "middleName", group: "member" },
  { keyText: "Last Name", field: "lastName", group: "member" },
  {
    keyText: "Extension / Suffix",
    field: "suffix",
    group: "member",
    row: "yes",
  },
  { keyText: "Gender", field: "gender", group: "member", row: "yes" },
  { keyText: "Date of Birth", field: "birthDate", group: "member" },
  { keyText: "Policy Number", field: "policyNumber", group: "card" },
  { keyText: "HMO Card Number", field: "cardNumber", group: "card" },
  { keyText: "Plan Type", field: "plan", group: "card" },
  { keyText: "Account Type", field: "accountType", group: "card" },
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
    title: "Procedure",
    value: "procedure",
    description: "Laboratory, diagnostics, and other procedures",
  },
  {
    title: "Consultation",
    value: "consultation",
    description: "Clinical assessment, and care planning",
  },
  {
    title: "Inpatient (IP)",
    value: "inpatient",
    description: "Surgery, room and board, etc.",
  },
  {
    title: "Pharmacy / Medicine",
    value: "pharmacy",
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
  { id: 1, key: "bk", name: "Banko Sentro" },
  { id: 2, key: "bm", name: "Banko Munisipyo" },
  { id: 3, key: "bdo", name: "Banko de Oro" },
];

export const ACCIDENT_NAME = "Accident";
export const EMERGENCY_NAME = "Emergency";

export const renameEmergencyForWindowPeriod = (
  isInWindowPeriod: boolean,
  name: string
): string => {
  if (
    isInWindowPeriod &&
    name.toLowerCase().includes(EMERGENCY_NAME.toLowerCase())
  ) {
    return ACCIDENT_NAME;
  }
  return name;
};
