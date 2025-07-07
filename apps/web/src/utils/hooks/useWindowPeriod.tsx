import { useMemo } from "react";
import { iMemberDetailsResponse } from "services/payors";
import { useAuthStore } from "stores/global/auth";
import { useListPrincipalDependentStore } from "stores/global/listPrincipalDependent";
import {
  iPlanWithPolicyNo,
  getPlansUnderWindowPeriod,
} from "utils/lib/planUtils";

// TODO: Refactor and use later once the get-digital-ids is integrated
export const useWindowPeriodByAuth = (): {
  plansUnderWindowPeriod: iPlanWithPolicyNo[];
  isAllPlansInWindowPeriod: boolean;
} => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const authMultiplePolicy: any = null; //useAuthStore((state) => state.authMultiplePolicy);
  const payorIds = authMultiplePolicy?.payorId;

  return useMemo(() => {
    const plans = payorIds
      ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
        payorIds.map((item: { benefitsInformation: any }) => {
          const benefitsInfo = item.benefitsInformation;
          return { ...benefitsInfo.plan, policyNo: benefitsInfo.policyNo };
        })
      : [];

    return getPlansUnderWindowPeriod(plans);
  }, [payorIds]);
};

// TODO: Remove and use useWindowPeriodByAuth instead once the get-digital-ids is integrated
export const useWindowPeriodByListPrincipalDependent = (): {
  plansUnderWindowPeriod: iPlanWithPolicyNo[];
  isAllPlansInWindowPeriod: boolean;
} => {
  const { authUser } = useAuthStore();
  const list = useListPrincipalDependentStore(
    (state) => state.listPrincipalDependent
  );
  const id = authUser?.profile?.id;

  return useMemo(() => {
    const plans: iPlanWithPolicyNo[] = [];
    list?.map((member: iMemberDetailsResponse) => {
      if (member.externalId === id) {
        plans.push({ ...member.plan, policyNo: member.policyNo });
      }
    });

    return getPlansUnderWindowPeriod(plans);
  }, [list, id]);
};
