import { useEffect } from "react";
import { AxiosError } from "axios";
import { shallow } from "zustand/shallow";
import { useQuery } from "@tanstack/react-query";
import { GenderType } from "../../../types/Global/constants";
import { useMemberProfileSetupStore } from "./store";
import { getApiErrorMsg } from "../../../utils/global";
import { DEFAULT_NO_VALUE } from "../../../components/forms/MNFormInput/MNFormInput";
import { iGenericLookUpObj } from "../../../types/Global/global";
import { verifyMembers } from "../../../services/members";
import { useAppProductCode } from "utils/hooks/useAppProductCode";

export const useMemberDetailsProvider = ({
  firstName,
  middleName,
  lastName,
  suffix,
  gender,
  dateOfBirth,
}: {
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string;
  gender: GenderType | string | object;
  dateOfBirth: string;
}) => {
  const [setMemberProfileDetails] = useMemberProfileSetupStore(
    (store) => [store.setMemberProfileDetails],
    shallow
  );
  const appProductCode = useAppProductCode();

  const {
    isLoading: loadingMemberProfile,
    isError,
    error,
  } = useQuery({
    queryKey: [
      "GET_MEMBER_PROFILE_DETAILS",
      firstName,
      middleName,
      lastName,
      suffix,
      gender,
      dateOfBirth,
    ],
    queryFn: async () => {
      const resp = await verifyMembers({
        firstName,
        middleName:
          middleName && middleName === DEFAULT_NO_VALUE
            ? DEFAULT_NO_VALUE.replace("/", "")
            : middleName
            ? middleName
            : DEFAULT_NO_VALUE.replace("/", ""),
        lastName,
        suffix,
        gender:
          typeof gender === "object"
            ? ((gender as iGenericLookUpObj).code as GenderType)
            : (gender as GenderType),
        dateOfBirth,
        productCode: appProductCode,
      });

      setMemberProfileDetails(resp ? { ...resp.data } : null);
      return resp;
    },
    refetchOnWindowFocus: false,
    retry: 1,
  });

  useEffect(() => {
    if (isError) {
      const errorMsg = getApiErrorMsg(error as AxiosError);
      console.log("Error: get-member-profile -- ", errorMsg);
    }
  }, [isError]);

  return { loadingMemberProfile };
};
