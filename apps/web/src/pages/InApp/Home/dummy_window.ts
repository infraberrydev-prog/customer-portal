interface iWindowPeriod {
  plan: {
    code: string;
    description: string;
    addOn: string;
    windowPeriod: boolean;
    windowEndDate: string;
    // windowInclusion: ?
  },
}

export const DUMMY_WINDOW: iWindowPeriod[] = [
  {
    plan: {
      code: "OONA",
      description: "OONA GOLD SHIELD",
      addOn: "-",
      windowPeriod: true,
      windowEndDate: "31-JUL-2025",
    },
  },
  {
    plan: {
      code: "OONA",
      description: "OONA GOLD SHIELD",
      addOn: "Reimbursement Request",
      windowPeriod: false,
      windowEndDate: "1-JAN-2025",
    },
  },
];