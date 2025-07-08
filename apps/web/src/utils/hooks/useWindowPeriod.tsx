import { useMemo } from "react";
import { useAuthStore } from "stores/global/auth";
import { iPayorIdInfo } from "types/User/users";
import {
  iPlanWithPolicyNo,
  getPlansUnderWindowPeriod,
} from "utils/lib/planUtils";

export const useWindowPeriodByAuth = (): {
  plansUnderWindowPeriod: iPlanWithPolicyNo[];
  isAllPlansInWindowPeriod: boolean;
} => {
  const { authMultiplePolicy } = useAuthStore();

  return useMemo(() => {
    const payorIds: iPayorIdInfo[] = authMultiplePolicy
      ? authMultiplePolicy[0].payorId
      : [];
    const plans: iPlanWithPolicyNo[] = [];
    if (payorIds) {
      payorIds.map((item) => {
        const benefitsInfo = item.benefitsInformation;
        if (benefitsInfo) {
          plans.push({ ...benefitsInfo.plan, policyNo: benefitsInfo.policyNo });
        }
      });
    }

    return getPlansUnderWindowPeriod(plans);
  }, [authMultiplePolicy]);
};
