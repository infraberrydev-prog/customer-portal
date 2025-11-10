import "./EmployeeView.scss";
import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { IonLabel, IonSpinner } from "@ionic/react";
import { isEmpty } from "lodash";
// import HealthGoalsWidget from "./HealthGoalsWidget/HealthGoalsWidget";
// import PartnersWidget from "./PartnersWidget/PartnersWidget";
// import NonMemberView from "pages/InApp/KonsultaProfile/NonMemberView/NonMemberView";
// import MemberCard from "./MemberCard/MemberCard";
// import philHealthIdFront from "assets/genericPNG/phil-health-id-front.png";
// import philHealthIdBack from "assets/genericPNG/phil-health-id-back.png";
import { IdCard, DependentCard, Profile, LinkIdsIcon, ReferralsIcon } from "assets/index";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useBreakpoint } from "utils/global";
import { useAuthStore } from "stores/global/auth";
import { useIdWidgetStore } from "pages/InApp/LinkedIds/IdWidget/useIdWidgetStore";
import { useMemberCardStore } from "./store";
import { useLinkedIdStore } from "../PayorView/store";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";
import { useFetchLinkedIds } from "utils/hooks/useFetchLinkedIds";
import { useReferralsStore } from "pages/InApp/Shop/store";
import { getDigitalId } from "services/auth";
import { MediflexCard, PayorCard, OtherCards, ReferralCards, StackCards } from "./provider";
import { iPayorIdInfo } from "types/User/users";
import { formatToTitleCase } from "utils/lib/common";
import { RENDER_PAGE_IDS } from "pages/InApp/LinkedIds/IdWidget/config";
import { MemberDataForm, useMediflexData, usePayorData } from "./MemberCard/provider";
import MNStackedCard, { CardTypes } from "components/MNStackedCard/MNStackedCard";
import ROUTES_URL from "routes/constants/routes";
import HomeSlides from "./HomeSlides/HomeSlides";

// const HOME_OPTIONS_EMPLOYEE = [
//   {
//     title: "View Your Verified IDs",
//     url: ROUTES_URL.memberLinkedIds.index,
//     logo: IdCard,
//   },
//   {
//     title: "View Your Other IDs",
//     // message: "Explore our range of products and services",
//     url: ROUTES_URL.memberLinkedIds.index,
//     logo: DependentCard,
//   },
//   {
//     title: "View Your Profile",
//     // message: "Update your personal information",
//     url: ROUTES_URL.profile.index,
//     logo: Profile,
//   },
// ];

const HOME_OPTIONS_EMPLOYEE = [
  {
    title: "Shop",
    url: ROUTES_URL.shop.index,
    logo: ReferralsIcon,
  },
  {
    title: "Link IDs",
    url: ROUTES_URL.memberLinkedIds.index,
    logo: LinkIdsIcon,
  },
]

const HOME_OPTIONS_PAYOR_PRINCIPAL = [
  {
    title: "View Your Verified IDs",
    url: ROUTES_URL.memberLinkedIds.index,
    logo: IdCard,
  },
  {
    title: "View Your Dependent IDs",
    url: ROUTES_URL.memberLinkedIds.index,
    logo: DependentCard,
  },
  {
    title: "View Your Profile",
    url: ROUTES_URL.profile.index,
    logo: Profile,
  },
];

const EmployeeView = () => {
  const { 
    authUser,
    setAuthMultiplePolicy, 
    isPrincipalAccount,
  } = useAuthStore();
  const { goTo } = useNavigateAnimation();
  const breakpoint = useBreakpoint();
  const { setRenderPage } = useIdWidgetStore();
  const mediflexData = useMediflexData() as MemberDataForm;
  const payorData = usePayorData() as MemberDataForm[];
  const { setMemberCardDetails } = useMemberCardStore();
  const { linkedIds } = useLinkedIdStore();
  const { updatedBrandsList } = useReferralsStore();
  const [stackCards, setStackCards] = useState<StackCards[]>();

  const {
    error: errorUserId,
    isError: isErrorUserId,
    data: resDigitalId,
    // isFetching: fetchingUserProfile,
    // refetch: refetchUserProfile,
  } = useQuery({
    queryKey: ["GET_USER_ID_EMPLOYEE"],
    queryFn: async () => {
      const authExternalId =
        authUser && !isEmpty(authUser) ? authUser.profile.id : "";
      if (!authExternalId) return null;
      const resp = await getDigitalId({ externalId: authExternalId });
      if (resp && resp.data) {
        setAuthMultiplePolicy([{ ...resp.data }]);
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

  const memberId = authUser?.profile?.id;
  const { refetcMemberLinkedIdList } = useFetchLinkedIds(memberId);

  useEffect(() => {
    if (memberId) refetcMemberLinkedIdList();
  }, [memberId]);

  const transformedData = useMemo(() => {
    return mediflexData ? [mediflexData, ...payorData] : payorData;
  }, [mediflexData, payorData])

  useEffect(() => {
    const mediflex = resDigitalId && resDigitalId.mediflexId;
    const payors = resDigitalId && resDigitalId.payorId || [];
    const referral = resDigitalId && resDigitalId.authRepId || [];

    const referralCards = referral.map((r: ReferralCards) => ({
      payor: {
        code: r.payor.code,
        name: mediflex?.personalInfo.nameOnCard,
        cardBackground: r.payor.cardBackground,
        cardLogo: r.payor.cardLogo,
      },
      catalog: {
        id: r.catalog.id,
        name: r.catalog.name,
        description: r.catalog.description,
      },
      type: "ReferralCard",
    })) as ReferralCards[] || [];
    
    const mediflexCard = mediflex && {
      id: mediflex.personalInfo.externalId || "",
      nameOnCard: mediflex.personalInfo.nameOnCard || "",
      firstName: authUser?.profile.personal.firstName || "",
      middleName: authUser?.profile.personal.middleName || "",
      lastName: authUser?.profile.personal.lastName || "",
      suffix: authUser?.profile.personal.suffix || "",
      cardNumber: mediflex.cardNumber || "",
      gender: mediflex.personalInfo.gender || "",
      dateOfBirth: mediflex.personalInfo.dateOfBirth || "",
      currStreetAddress: mediflex.personalInfo.streetAddress || "",
      currBarangay: mediflex.personalInfo.barangay || "",
      currCityMunicipality: mediflex.personalInfo.cityMunicipality || "",
      currProvince: mediflex.personalInfo.province || "",
      emailAddress: mediflex.personalInfo.email || "",
      mobileNumber: mediflex.personalInfo.mobileNo || "",
      employmentCompany: authUser && authUser?.account && authUser?.account.name
        ? authUser?.account.name
        : "",
      employeeNumber: mediflex.employmentInfo.employeeNo || "",
      employeePosition: mediflex.employmentInfo.position || "",
      dateHired: mediflex.employmentInfo.hireDate || "",
      orgContactNumber: mediflex.employmentInfo.orgContactNo || "",
      orgAddress: mediflex.employmentInfo.orgAddress || "",
      authorizedSignatory: mediflex.employmentInfo.authorizedSignatory || "",
      emergencyName: mediflex.emergencyInfo.name || "",
      emergencyAddress: mediflex.emergencyInfo.address || "",
      emergencyMobileNumber: mediflex.emergencyInfo.mobileNo || "",
      dateCreated: mediflex.dateIssued || "",
      isVerified: true,
      idCardType: mediflex.type || "",
      cardAsset: {
        logo: mediflex.cardLogo || "",
        background: mediflex.cardBackground || "",
        watermark: "",
        thumbnail: "",
      },
      type: "MemberCard" as CardTypes,
    } as MediflexCard;
  
    const payorCard = payors.map((p: iPayorIdInfo) => ({
      id: p.memberInfo.externalId || "",
      cardNumber: p.cardNumber || "",
      gender: p.memberInfo.gender || "",
      dateOfBirth: p.memberInfo.dateOfBirth || "",
      cardAsset: {
        logo: p.cardLogo || "",
        background: p.cardBackground || "",
        watermark: "",
        thumbnail: "",
      },
      dateCreated: p.dateIssued || "",
      dateVerified: p.benefitsInformation?.statusMovementDate || "",
      isVerified: p.benefitsInformation?.status === "A" || "",
      accountType: p.benefitsInformation?.accountType || "",
      accountNumber: p.benefitsInformation?.accountNumber || "", 
      principalName: p.benefitsInformation?.principalName || "",
      policyNumber: p.benefitsInformation?.policyNo || "",
      nameOnCard: p.memberInfo.nameOnCard || "",
      coverageStartDate: p.benefitsInformation?.coverageStartDate || "",
      coverageEndDate: p.benefitsInformation?.coverageEndDate || "",
      statusMovementDate: p.benefitsInformation?.statusMovementDate || "",
      maximumCoverageLimit: p.benefitsInformation?.maximumCoverageLimit || "",
      relationship: p.benefitsInformation?.relationship || "",
      dependents: p.benefitsInformation?.dependents || [],
      plan: p.benefitsInformation?.plan || "",
      idCardType: p.type || "",
      status: p.benefitsInformation?.status || "",
      type: "MemberCard" as CardTypes,
    })) as PayorCard[];
  
    const memberCardData = {
      mediflexCard: (mediflexCard ?? {}) as MediflexCard,
      payorCard: payorCard ?? [],
    };

    const otherCards = linkedIds?.length ? 
      linkedIds
        .filter((id) => !isEmpty(id.frontIdUrl))
        .map((id) => ({
          description: id.description || "",
          idNo: id.idNo || "",
          frontIdUrl: id.frontIdUrl || "",
          backIdUrl: id.backIdUrl || "",
          dateVerified: id.dateVerified || null,
          dateCreated: id.dateCreated || "",
          isVerified: !!id.isVerified,
          type: "OtherCard" as CardTypes,
        })) as OtherCards[] : [];

    const fullStack: StackCards = {
      referralCard: referralCards || [],
      memberCard: memberCardData,
      otherCard: otherCards || [],
    };

    setStackCards([fullStack]);
    setMemberCardDetails(transformedData);
  }, [linkedIds, resDigitalId, transformedData, updatedBrandsList]);

  return (
    <div className={`employee-home ${breakpoint}`}>
      <div className="employee-welcome-options">
        <div className="employee-welcome-ctnr">
          <IonLabel className="welcome-greetings">{`Hi, ${
            authUser && formatToTitleCase(authUser.profile.personal.firstName)
          }!`}</IonLabel>
          <IonLabel className="welcome-msg">
            How can we help you today?
          </IonLabel>
        </div>
        <div className="card-container">
          <div className="card-stacks-container">
            {!stackCards || !transformedData ? (
              <IonSpinner name="crescent"></IonSpinner>
            ) : (
              <MNStackedCard cards={stackCards} />
            )}
          </div>
          <div className="employee-options secondary mn-bd-color">
            {isPrincipalAccount
              ? HOME_OPTIONS_PAYOR_PRINCIPAL.map((option, index) => (
                  <div className="employee-option" key={index}>
                    <IonLabel
                      className="home-option-title"
                      onClick={() => {
                        if (index == 0) {
                          setRenderPage(RENDER_PAGE_IDS.verified);
                        }
                        if (index == 1) {
                          setRenderPage(RENDER_PAGE_IDS.dependent);
                        }
                        goTo(option.url);
                      }}
                    >
                      <option.logo />
                      {option.title}
                    </IonLabel>
                    {/* <IonLabel className="option-msg">{option?.message}</IonLabel> */}
                  </div>
                ))
              : HOME_OPTIONS_EMPLOYEE.map((option, index) => (
                  <div className="employee-option shop" key={index}>
                    <IonLabel
                      className="home-option-title"
                      onClick={() => {
                        // if (index == 0) {
                        //   setRenderPage(RENDER_PAGE_IDS.verified);
                        // }
                        if (index == 1) {
                          setRenderPage(RENDER_PAGE_IDS.other);
                        }
                        goTo(option.url);
                      }}
                    >
                      <option.logo />
                      {option.title}
                    </IonLabel>
                    {/* <IonLabel className="option-msg">{option?.message}</IonLabel> */}
                  </div>
                ))}
          </div>
        </div>
        <div className="mn-flex column gap-16 banner">
          <HomeSlides />
          {/* {kppSignUp} */}
        </div>

        {/* <HealthGoalsWidget />
        <PartnersWidget /> */}
      </div>
    </div>
  );
};

export default EmployeeView;
