export interface iPlan {
  code: string;
  description: string;
  addOn: string;
  windowPeriod: boolean;
  windowEndDate: string;
}

export interface iPlanWithPolicyNo extends iPlan {
  policyNo: string;
}

export const isPlanUnderWindowPeriod = (plan: iPlan | null | undefined) => {
  if (!plan) return false;
  if (plan.windowPeriod) {
    try {
      // TODO: SECURITY RISK: This checker date should be in BE as the date can be manipulated in the client side (by changing the date in user's device).
      const now = new Date();
      const endDate = new Date(plan.windowEndDate);
      if (now >= endDate) return false;
      return true;
    } catch (e) {
      console.error("Invalid window end date", e);
      return false;
    }
  }

  return false;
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
