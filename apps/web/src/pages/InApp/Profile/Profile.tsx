import "./Profile.scss";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "../../../utils/global";
import AddressWidget from "./Details/AddressWidget/AddressWidget";
import ProfileInfoWidget from "./Details/ProfileInfoWidget/ProfileInfoWidget";
import EmploymentInfoWidget from "./Details/EmploymentInfoWidget/EmploymentInfoWidget";
import { MEMBER_ACCOUNT_TYPE_CONFIG } from "../../../types/Global/constants";
import { useAuthStore } from "../../../stores/global/auth";
// import IdWidget from "../LinkedIds/IdWidget/IdWidget";
import { isEmpty } from "lodash";
// import {
//   iMemberLinkedId,
//   iPrincipalMultipleId,
// } from "../../../types/User/users";
import { useQuery } from "@tanstack/react-query";
import { getDigitalId } from "services/auth";
import PrincipalIds from "../LinkedIds/PrincipalIds/PrincipalIds";

const Profile = () => {
  const breakpoint = useBreakpoint();
  const { authUser } = useAuthStore();

  const {
    data: resDigitalId,
    // isFetching: fetchingUserProfile,
    // refetch: refetchUserProfile,
  } = useQuery({
    queryKey: ["GET_USER_ID"],
    queryFn: async () => {
      const authExternalId =
        authUser && !isEmpty(authUser) ? authUser.profile.id : "";
      if (!authExternalId) return null;
      const resp = await getDigitalId({ externalId: authExternalId });
      // if (resp && resDigitalId && resDigitalId.data) {
      //   setAuthMultiplePolicy({
      //     ...resDigitalId.data,
      //   });
      // }
      return resp;
    },
    refetchOnWindowFocus: false,
    retry: 1,
  });

  console.log(resDigitalId);

  // const transformedData: iMemberLinkedId[] =
  //   resDigitalId?.data.payorId?.map((item) => ({
  //     idNo: item.cardNumber,
  //     type: "MemberCard",
  //     description: item.type == "OONA" ? "OONA INSURANCE" : item.type,
  //     isVerified: true,
  //     frontIdUrl: "",
  //     backIdUrl: "",
  //     dateVerified: "",
  //     dateCreated: "",
  //     accountNumber: item.benefitsInformation?.policyNo ?? "",
  //     policyNumber: item.benefitsInformation?.policyNo ?? "",
  //   })) || [];

  // console.log(transformedData, "--transformed");

  // const transformedMultipleIdData: iPrincipalMultipleId[] =
  //   resDigitalId?.data.payorId?.map((item) => ({
  //     idNo: item.cardNumber,
  //     type: "MemberCard",
  //     description: item.type == "OONA" ? "OONA INSURANCE" : item.type,
  //     isVerified: true,
  //     frontIdUrl: "",
  //     backIdUrl: "",
  //     dateVerified: "",
  //     dateCreated: "",
  //     accountNumber: item.benefitsInformation?.policyNo ?? "",
  //     policyNumber: item.benefitsInformation?.policyNo ?? "",
  //     firstName: item.memberInfo?.nameOnCard?.split(" ")[0] ?? "",
  //     lastName: item.memberInfo?.nameOnCard?.split(" ").slice(-1)[0] ?? "",
  //     middleName: "",
  //     accountName: item.type ?? "",
  //     principalName: item.benefitsInformation?.principalName ?? "",
  //   })) || [];

  // const allLinkIds = compact(
  //   concat(authUser?.verifyIds, authUser?.linkedIds) || []
  //   // concat(
  //   //   authUser?.verifyIds,
  //   //   authUser?.linkedIds,
  //   //   transformedMultipleIdData
  //   // ) || []
  // );

  //setAuthMultiplePolicy(transformedMultipleIdData);

  // const filterVerifiedIds = filter(
  //   allLinkIds,
  //   (ids: iMemberLinkedId) => ids.isVerified
  // );

  return (
    <MNPageNavAnimation>
      <div className={`profile-details-page ${breakpoint}`}>
        <div className="profile-details-header">Profile</div>
        <div className="profile-details-container">
          <ProfileInfoWidget />
          {authUser?.account.type.code === MEMBER_ACCOUNT_TYPE_CONFIG.C.id &&
            authUser?.employmentInformation && <EmploymentInfoWidget />}
          <AddressWidget />
          {/* <IdWidget
            title="Linked IDs"
            idWidgetType="verified"
            memberLinkedIds={filterVerifiedIds as iMemberLinkedId[]}
            hideActionBtn={true}
            showButtonViewIds
            showPagination={true}
          /> */}
          {/* <IdWidget
            title="Verified IDs"
            idWidgetType="verified"
            memberLinkedIds={filterVerifiedIds as iMemberLinkedId[]}
            showButtonViewIds
            hideActionBtn={true}
            data={transformedMultipleIdData}
            showPagination={true}
          /> */}
          <PrincipalIds />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default Profile;
