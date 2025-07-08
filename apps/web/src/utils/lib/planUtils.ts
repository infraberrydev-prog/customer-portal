export interface iPlan {
  code: string;
  description: string;
  addOn: string;
  isWithinTheWindowPeriod: boolean;
  windowPeriod: boolean;
  windowEndDate: string;
}

export interface iPlanWithPolicyNo extends iPlan {
  policyNo: string;
}

export const isPlanUnderWindowPeriod = (plan: iPlan | null | undefined) => {
  if (!plan) return false;
  return plan.isWithinTheWindowPeriod;
};

export const getPlansUnderWindowPeriod = (
  plans: iPlanWithPolicyNo[]
): {
  plansUnderWindowPeriod: iPlanWithPolicyNo[];
  isAllPlansInWindowPeriod: boolean;
} => {
  const plansUnderWindowPeriod = plans
    ? plans.filter((item) => isPlanUnderWindowPeriod(item))
    : [];

  return {
    plansUnderWindowPeriod,
    isAllPlansInWindowPeriod:
      plans.length > 0
        ? plansUnderWindowPeriod.length === plans?.length
        : false,
  };
};
