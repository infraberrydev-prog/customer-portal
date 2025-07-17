import ROUTES_URL from "routes/constants/routes";
import {
  MEMBER_PLAN_STATUS,
  MemberPlanStatusType,
} from "types/Global/constants";
import { iPayorIdInfo } from "types/User/users";

// Not allowed access control list (not allowed urls)
const ACL_TABLE_BY_PLAN_STATUS = {
  [MEMBER_PLAN_STATUS.CANCELLED]: [ROUTES_URL.loa.request],
  [MEMBER_PLAN_STATUS.EXPIRED]: [
    ROUTES_URL.reimbursement.request,
    ROUTES_URL.loa.request,
  ],
  [MEMBER_PLAN_STATUS.SUSPENDED]: [
    ROUTES_URL.reimbursement.request,
    ROUTES_URL.loa.request,
    ROUTES_URL.external.submitOtherClaims,
  ],
  [MEMBER_PLAN_STATUS.UNDER_WINDOW_PERIOD]: [
    ROUTES_URL.loa.request,
    ROUTES_URL.loa.view,
    ROUTES_URL.loa.viewDetails,
  ],
  [MEMBER_PLAN_STATUS.ACTIVE]: [],
};

export interface iPlan {
  code: string;
  description: string;
  addOn: string;
  isWithinTheWindowPeriod: boolean;
  windowPeriod: boolean;
  windowEndDate: string;
}

// Other data related to plan/policy
export interface iPlanWithOtherData extends iPlan {
  policyNo: string;
  status: MemberPlanStatusType;
}

export const isPlanUnderWindowPeriod = (
  plan: iPlan | null | undefined,
  status: MemberPlanStatusType | null | undefined
) => {
  if (!plan) return false;
  if (status && (isPlanSuspended(status) || isPlanCancelled(status)))
    return false;
  return plan.isWithinTheWindowPeriod;
};

export const getPlansUnderWindowPeriod = (
  plans: iPlanWithOtherData[]
): {
  plansUnderWindowPeriod: iPlanWithOtherData[];
  isAllPlansInWindowPeriod: boolean;
} => {
  const plansUnderWindowPeriod = plans
    ? plans.filter((item) => isPlanUnderWindowPeriod(item, item.status))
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
  statuses: MemberPlanStatusType[] = [
    MEMBER_PLAN_STATUS.SUSPENDED,
    MEMBER_PLAN_STATUS.CANCELLED,
    MEMBER_PLAN_STATUS.UNDER_WINDOW_PERIOD,
    MEMBER_PLAN_STATUS.ACTIVE,
    MEMBER_PLAN_STATUS.EXPIRED,
  ]
) => {
  const groups: Record<string, iPayorIdInfo[]> = Object.fromEntries(
    statuses.map((status) => [status, []])
  );

  plans.forEach((plan) => {
    const benefitsInfo = plan?.benefitsInformation;
    if (!benefitsInfo) return;

    const status = benefitsInfo.status;
    const isExpired = benefitsInfo.isExpired;
    const isWindowPeriod = isPlanUnderWindowPeriod(
      { ...benefitsInfo.plan },
      status
    );

    let actualStatus = "";
    if (isExpired) {
      actualStatus = MEMBER_PLAN_STATUS.EXPIRED;
    } else if (status === MEMBER_PLAN_STATUS.SUSPENDED) {
      actualStatus = MEMBER_PLAN_STATUS.SUSPENDED;
    } else if (status === MEMBER_PLAN_STATUS.CANCELLED) {
      actualStatus = MEMBER_PLAN_STATUS.CANCELLED;
    } else if (isWindowPeriod) {
      actualStatus = MEMBER_PLAN_STATUS.UNDER_WINDOW_PERIOD;
    } else {
      actualStatus = MEMBER_PLAN_STATUS.ACTIVE;
    }

    if (status && groups[actualStatus]) {
      groups[actualStatus].push(plan);
    }
  });

  return groups;
};

export const isPlanSuspended = (status: MemberPlanStatusType) => {
  return status === MEMBER_PLAN_STATUS.SUSPENDED;
};

export const isPlanCancelled = (
  status: MemberPlanStatusType | null | undefined
) => {
  return status === MEMBER_PLAN_STATUS.CANCELLED;
};

// Get not allowed access control by plan status (not allowed urls)
export const getACLListByPlan = (
  statuses: MemberPlanStatusType[]
): string[] => {
  if (!statuses.length) return [];

  let finalACL = ACL_TABLE_BY_PLAN_STATUS[statuses[0]];

  for (let i = 1; i < statuses.length; i++) {
    const set = new Set(ACL_TABLE_BY_PLAN_STATUS[statuses[i]]);
    finalACL = finalACL.filter((item) => set.has(item));
  }

  return finalACL;
};
