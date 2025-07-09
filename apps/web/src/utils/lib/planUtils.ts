import {
  MEMBER_PLAN_STATUS,
  MemberPlanStatusType,
} from "types/Global/constants";
import { iPayorIdInfo } from "types/User/users";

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

export const groupPlansByStatus = (
  plans: iPayorIdInfo[],
  statuses: MemberPlanStatusType[]
) => {
  const groups: Record<string, iPayorIdInfo[]> = Object.fromEntries(
    statuses.map((status) => [status, []])
  );

  plans.forEach((plan) => {
    const status = plan?.benefitsInformation?.status;
    if (status && groups[status]) {
      groups[status].push(plan);
    }
  });

  return groups;
};

export const isPlanSuspended = (status: MemberPlanStatusType) => {
  return status === MEMBER_PLAN_STATUS.SUSPENDED;
};

export const isPlanCancelled = (status: MemberPlanStatusType) => {
  return status === MEMBER_PLAN_STATUS.CANCELLED;
};
