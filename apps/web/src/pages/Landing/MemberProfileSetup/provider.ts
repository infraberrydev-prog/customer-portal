import { useEffect } from "react";
import { AxiosError } from "axios";
// import { shallow } from "zustand/shallow";
import { useQuery } from "@tanstack/react-query";
import { GenderType } from "../../../types/Global/constants";
// import { useMemberProfileSetupStore } from "./store";
// import { iGenericLookUpObj } from "../../../types/Global/global";
// import { useAuthStore } from "../../../stores/global/auth";
import { getApiErrorMsg } from "../../../utils/global";
// import { DEFAULT_NO_VALUE } from "../../../components/forms/MNFormInput/MNFormInput";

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
  // const [setMemberProfileDetails] = useMemberProfileSetupStore(
  //   (store) => [store.setMemberProfileDetails],
  //   shallow
  // );
  // const { authUser } = useAuthStore((store) => {
  //   return { authUser: store.authUser };
  // }, shallow);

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
      // const resp = await getMemberProfile({
      //   accountID: authUser?.account.id ?? "",
      //   firstName,
      //   middleName:
      //     middleName && middleName === DEFAULT_NO_VALUE
      //       ? ""
      //       : middleName
      //       ? middleName
      //       : "",
      //   lastName,
      //   suffix,
      //   gender:
      //     typeof gender === "object"
      //       ? ((gender as iGenericLookUpObj).code as GenderType)
      //       : (gender as GenderType),
      //   dateOfBirth,
      // });
      // console.log(firstName, middleName, lastName, suffix, gender, dateOfBirth);
      // console.log("resp -- ", resp);
      // setMemberProfileDetails(resp ? { ...resp.data } : null);
      // return resp;
      return null;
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
