import { useMemo } from "react";
import { useAuthStore } from "stores/global/auth";
import { MEMBER_PLAN_STATUS } from "types/Global/constants";
import { iPayorIdInfo } from "types/User/users";
import { groupPlansByStatus } from "utils/lib/planUtils";

export const usePlanStatus = (): {
  isAllPlanSuspended: boolean;
  isAllPlanCancelled: boolean;
  isAllPlanCancelledOrSuspended: boolean;
} => {
  const { authMultiplePolicy } = useAuthStore();

  return useMemo(() => {
    const payorIds: iPayorIdInfo[] = authMultiplePolicy
      ? authMultiplePolicy[0].payorId
      : [];
    const groupByStatus = groupPlansByStatus(payorIds, [
      MEMBER_PLAN_STATUS.SUSPENDED,
      MEMBER_PLAN_STATUS.CANCELLED,
    ]);

    const payorIdsLen = payorIds?.length;
    const suspendedCancelledCombineLen =
      groupByStatus[MEMBER_PLAN_STATUS.SUSPENDED].length +
      groupByStatus[MEMBER_PLAN_STATUS.CANCELLED].length;

    return {
      isAllPlanSuspended:
        groupByStatus[MEMBER_PLAN_STATUS.SUSPENDED].length === payorIdsLen,
      isAllPlanCancelled:
        groupByStatus[MEMBER_PLAN_STATUS.CANCELLED].length === payorIdsLen,
      isAllPlanCancelledOrSuspended:
        suspendedCancelledCombineLen === payorIdsLen,
    };
  }, [authMultiplePolicy]);
};
