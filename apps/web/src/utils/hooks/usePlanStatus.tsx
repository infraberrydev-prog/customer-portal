import { useMemo } from "react";
import { useAuthStore } from "stores/global/auth";
import { MEMBER_PLAN_STATUS } from "types/Global/constants";
import { iPayorIdInfo } from "types/User/users";
import { groupPlansByStatus } from "utils/lib/planUtils";

export const usePlanStatus = (): {
  hasPlanSuspended: boolean;
  hasPlanCancelled: boolean;
  hasPlanWindowPeriod: boolean;
  hasPlanActive: boolean;
  hasPlanExpired: boolean;
} => {
  const { authMultiplePolicy } = useAuthStore();

  return useMemo(() => {
    const payorIds: iPayorIdInfo[] = authMultiplePolicy
      ? authMultiplePolicy[0].payorId
      : [];
    const groupByStatus = groupPlansByStatus(payorIds);

    return {
      hasPlanSuspended: groupByStatus[MEMBER_PLAN_STATUS.SUSPENDED].length > 0,
      hasPlanCancelled: groupByStatus[MEMBER_PLAN_STATUS.CANCELLED].length > 0,
      hasPlanWindowPeriod:
        groupByStatus[MEMBER_PLAN_STATUS.UNDER_WINDOW_PERIOD].length > 0,
      hasPlanActive: groupByStatus[MEMBER_PLAN_STATUS.ACTIVE].length > 0,
      hasPlanExpired: groupByStatus[MEMBER_PLAN_STATUS.EXPIRED].length > 0,
    };
  }, [authMultiplePolicy]);
};
