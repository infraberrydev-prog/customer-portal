import { useQuery } from "@tanstack/react-query";
import { isEmpty } from "lodash";
import { getDigitalId } from "services/auth";
import { useMNDisplayError } from "./useMNDisplayError";
import { useAppSettingsStore } from "stores/global/appSettings";
import { useAuthStore } from "stores/global/auth";
import { useMemberCardStore } from "pages/InApp/Home/EmployeeView/store";
import { 
  MediflexCard, 
  mediflexCardData, 
  PayorCard, 
  payorCardsData, 
  ReferralCards, 
  referralCardsData
} from "pages/InApp/Home/EmployeeView/provider";
import { AuthUser, iMediflexIdInfo } from "types/User/users";

export const useFetchDigitalIds = () => {
  const { authUser, setAuthMultiplePolicy } = useAuthStore();
  const { setIdCards } = useMemberCardStore();
  const { appSettings } = useAppSettingsStore();

  const {
    refetch: refetchUserProfile,
    data: resDigitalId,
    isFetching: fetchingUserProfile,
    error: errorUserId,
    isError: isErrorUserId,
  } = useQuery({
    queryKey: ["GET_USER_ID", authUser?.profile?.id],
    queryFn: async () => {
      const authExternalId =
        authUser && !isEmpty(authUser) ? authUser.profile.id : "";
      if (!authExternalId) return null;
      const resp = await getDigitalId({ 
        externalId: authExternalId,
        payorCode: appSettings?.subdomain || "",
      });
      if (resp && resp.data) {
        setAuthMultiplePolicy([{ ...resp.data }]);
        const memberCardData = {
          mediflexCard: 
            mediflexCardData(
              [resp?.data?.mediflexId] as iMediflexIdInfo[], 
              authUser as AuthUser
            ) as MediflexCard[],
          payorCard: payorCardsData(resp?.data?.payorId) as PayorCard[] ?? [],
        };
        setIdCards({
          referralCards: referralCardsData(
            resp?.data?.authRepId as ReferralCards[], 
            resp?.data.mediflexId.personalInfo.nameOnCard) || [],
          memberCards: memberCardData,
        });
      }
      return resp.data;
    },
    refetchOnWindowFocus: false,
    retry: 1,
    enabled: !!authUser?.profile?.id,
  });
  
  useMNDisplayError({
    error: errorUserId,
    isError: isErrorUserId,
  });

  return {
    refetchUserProfile,
    resDigitalId,
    fetchingUserProfile,
    errorUserId,
    isErrorUserId,
  };
};