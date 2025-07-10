import { useMemo } from "react";
import { useAuthStore } from "stores/global/auth";
import { iPayorIdInfo } from "types/User/users";
import {
  iPlanWithOtherData,
  getPlansUnderWindowPeriod,
} from "utils/lib/planUtils";

export const useWindowPeriodByAuth = (): {
  plansUnderWindowPeriod: iPlanWithOtherData[];
  isAllPlansInWindowPeriod: boolean;
} => {
  const { authMultiplePolicy } = useAuthStore();

  return useMemo(() => {
    const payorIds: iPayorIdInfo[] = authMultiplePolicy
      ? authMultiplePolicy[0].payorId
      : [];
    const plans: iPlanWithOtherData[] = [];
    if (payorIds) {
      payorIds.map((item) => {
        const benefitsInfo = item.benefitsInformation;
        if (benefitsInfo) {
          plans.push({
            ...benefitsInfo.plan,
            policyNo: benefitsInfo.policyNo,
            status: benefitsInfo.status,
          });
        }
      });
    }

    return getPlansUnderWindowPeriod(plans);
  }, [authMultiplePolicy]);
};
