import { useQuery } from "@tanstack/react-query";
import { isEmpty } from "lodash";
import { getDigitalId } from "services/auth";
import { useMNDisplayError } from "./useMNDisplayError";
import { useAuthStore } from "stores/global/auth";
import { useMemberCardStore } from "pages/InApp/Home/EmployeeView/store";
import { mediflexCardData, payorCardsData, ReferralCards, referralCardsData, StackCards } from "pages/InApp/Home/EmployeeView/provider";
import { AuthUser, iMediflexIdInfo } from "types/User/users";

export const useFetchDigitalIds = () => {
  const { authUser, setAuthMultiplePolicy } = useAuthStore();
  const { idCards, setIdCards } = useMemberCardStore();

  const {
    refetch: refetchUserProfile,
    data: resDigitalId,
    isFetching: fetchingUserProfile,
    error: errorUserId,
    isError: isErrorUserId,
  } = useQuery({
    queryKey: ["GET_USER_ID"],
    queryFn: async () => {
      const authExternalId =
        authUser && !isEmpty(authUser) ? authUser.profile.id : "";
      if (!authExternalId) return null;
      const resp = await getDigitalId({ externalId: authExternalId });
      if (resp && resp.data) {
        setAuthMultiplePolicy([{ ...resp.data }]);
        const memberCardData = {
          mediflexCard: mediflexCardData(
            [resp?.data?.mediflexId] as iMediflexIdInfo[], 
            authUser as AuthUser
          ),
          payorCard: payorCardsData(resp?.data?.payorId) ?? [],
        };
        const linkedIdCards: StackCards = {
          ...idCards,
          referralCards: referralCardsData(
            resp?.data?.authRepId as ReferralCards[], 
            memberCardData.mediflexCard[0].nameOnCard) || [],
          memberCards: memberCardData,
        };
        setIdCards(linkedIdCards);
      }
      return resp.data;
    },
    refetchOnWindowFocus: false,
    retry: 1,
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