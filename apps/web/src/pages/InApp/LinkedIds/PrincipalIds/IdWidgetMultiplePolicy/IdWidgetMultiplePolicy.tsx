import "./IdWidgetMultiplePolicy.scss";
import { memo, useMemo } from "react";
import { IonImg, IonLabel } from "@ionic/react";
import { VerifiedIcon } from "assets/index";
import { useBreakpoint } from "utils/global";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useMNDialogStore } from "components/MNDialog/store";
import { iPrincipalMultipleId } from "types/User/users";
import { maskNumber } from "utils/lib/common";
import dayjs from "dayjs";
import { isEmpty } from "lodash";
// import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import { useAuthStore } from "stores/global/auth";
import { DEFAULT_DATE_FORMAT } from "utils/lib/validations";
import MemberCard from "pages/InApp/Home/EmployeeView/MemberCard/MemberCard";
import MNViewMemberCardDetails from "components/MNStackedCard/MNViewMemberCardDetails/MNViewMemberCardDetails";
import { useMemberAccountDetailsStore } from "pages/InApp/Home/EmployeeView/store";
// import { useMNPagination } from "utils/hooks/useMNPagination";
import MNThumbnailPhotoPreview from "components/MNThumbnailPhotoPreview/MNThumbnailPhotoPreview";

interface IdWidgetProps {
  cards: iPrincipalMultipleId[];
}

const IdWidgetMultiplePolicy: React.FC<IdWidgetProps> = ({ cards }) => {
  const breakpoint = useBreakpoint();
  const { showDialog } = useMNDialogStore();
  // const { isOona } = useSubdomainStore();
  const { authUser, authMultiplePolicy, isPayor } = useAuthStore();
  const { memberAccountDetails } = useMemberAccountDetailsStore();

  // const { page } = useMNPagination();

  // const transform = useMemo(() => {
  //   if (!authMultiplePolicy) return [];

  //   return authMultiplePolicy
  //     .map((policy) => {
  //       const mediflex = policy.mediflexId
  //         ? {
  //             faceUrl: "",
  //             id: policy.mediflexId.cardNumber,
  //             firstName: "",
  //             middleName: "",
  //             lastName: "",
  //             suffix: "",
  //             cardNumber: policy.mediflexId.cardNumber,
  //             gender: policy.mediflexId.personalInfo?.gender ?? "",
  //             dateOfBirth: policy.mediflexId.personalInfo?.dateOfBirth ?? "",
  //             streetAddress: "",
  //             barangay: "",
  //             cityMunicipality: "",
  //             province: "",
  //             zipCode: "",
  //             emailAddress: "",
  //             mobileNumber: "",
  //             eSign: "",
  //             employmentCompany: "",
  //             employeeNumber: "",
  //             employeePosition: "",
  //             dateHired: "",
  //             employmentType: "",
  //             orgContactNumber: "",
  //             orgAddress: "",
  //             authorizedESig: "",
  //             authorizedSignatory: "",
  //             logoUrl: "",
  //             watermarkLogoUrl: "",
  //             emergencyName: "",
  //             emergencyAddress: "",
  //             emergencyMobileNumber: "",
  //             verifiedIds: [],
  //             dateIssued: policy.mediflexId.dateIssued || "",
  //             payor: "MEDIFLEX",
  //             accountNumber: memberAccountDetails?.accountNumber || "-",
  //             accountType: memberAccountDetails?.accountType || "-",
  //             principalName: memberAccountDetails?.principalName || "",
  //             policyNumber:
  //               memberAccountDetails?.policyNumber?.toString() || "-",
  //             showID: policy.mediflexId.cardNumber,
  //             nameOnCard: policy.mediflexId.personalInfo?.nameOnCard ?? "",
  //             coverageStartDate: memberAccountDetails?.coverageStartDate || "-",
  //             coverageEndDate: memberAccountDetails?.coverageEndDate || "-",
  //             maximumCoverageLimit:
  //               memberAccountDetails?.maxCoverageLimit?.toString() || "-",
  //             plan: {
  //               code: memberAccountDetails?.plan?.code || "-",
  //               description: memberAccountDetails?.plan?.description || "-",
  //               addOn: memberAccountDetails?.plan?.addOn || "-",
  //             },
  //             dependents: memberAccountDetails?.dependentNames || [],
  //           }
  //         : null;

  //       const payorIds =
  //         policy.payorId?.map((item) => ({
  //           faceUrl: "",
  //           id: item.cardNumber,
  //           firstName: "",
  //           middleName: "",
  //           lastName: "",
  //           suffix: "",
  //           cardNumber: item.cardNumber,
  //           gender: item.memberInfo?.gender ?? "",
  //           dateOfBirth: item.memberInfo?.dateOfBirth ?? "",
  //           streetAddress: "",
  //           barangay: "",
  //           cityMunicipality: "",
  //           province: "",
  //           zipCode: "",
  //           emailAddress: "",
  //           mobileNumber: "",
  //           eSign: "",
  //           employmentCompany: "",
  //           employeeNumber: "",
  //           employeePosition: "",
  //           dateHired: "",
  //           employmentType: "",
  //           orgContactNumber: "",
  //           orgAddress: "",
  //           authorizedESig: "",
  //           authorizedSignatory: "",
  //           logoUrl: "",
  //           watermarkLogoUrl: "",
  //           emergencyName: "",
  //           emergencyAddress: "",
  //           emergencyMobileNumber: "",
  //           verifiedIds: [],
  //           dateIssued: "",
  //           payor: item.type === "OONA" ? "OONA INSURANCE" : item.type,
  //           accountNumber: item.benefitsInformation?.policyNo ?? "",
  //           accountType: item.benefitsInformation?.accountType ?? "",
  //           principalName: item.benefitsInformation?.principalName ?? "",
  //           policyNumber: item.benefitsInformation?.policyNo ?? "",
  //           showID: item.cardNumber,
  //           plan: {
  //             code: item.benefitsInformation?.plan?.code ?? "",
  //             description: item.benefitsInformation?.plan?.description ?? "",
  //             addOn: item.benefitsInformation?.plan?.addOn ?? "",
  //           },
  //           coverageStartDate:
  //             item.benefitsInformation?.coverageStartDate ?? "",
  //           coverageEndDate: item.benefitsInformation?.coverageEndDate ?? "",
  //           maximumCoverageLimit:
  //             item.benefitsInformation?.maximumCoverageLimit ?? "",
  //           nameOnCard: item.memberInfo?.nameOnCard ?? "",
  //           dependents: item.benefitsInformation?.dependents || [],
  //         })) ?? [];

  //       return !isPayor ? [mediflex].filter(Boolean) : payorIds;

  //       // console.log(mediflex, "");
  //       // return [mediflex];
  //     })
  //     .flat();
  // }, [authMultiplePolicy, memberAccountDetails]);

  const transform = useMemo(() => {
    if (!authMultiplePolicy) return [];

    const mediflex = authMultiplePolicy?.[0]?.mediflexId
      ? {
          faceUrl: "",
          id: authMultiplePolicy[0].mediflexId.cardNumber,
          payorType: authMultiplePolicy[0].mediflexId.type,
          firstName: "",
          middleName: "",
          lastName: "",
          suffix: "",
          cardNumber: authMultiplePolicy[0].mediflexId.cardNumber,
          gender: authMultiplePolicy[0].mediflexId.personalInfo?.gender ?? "",
          dateOfBirth:
            authMultiplePolicy[0].mediflexId.personalInfo?.dateOfBirth ?? "",
          streetAddress: "",
          barangay: "",
          cityMunicipality: "",
          province: "",
          zipCode: "",
          emailAddress: "",
          mobileNumber: "",
          eSign: "",
          employmentCompany: "",
          employeeNumber: "",
          employeePosition: "",
          dateHired: "",
          employmentType: "",
          orgContactNumber: "",
          orgAddress: "",
          authorizedESig: "",
          authorizedSignatory: "",
          logoUrl: "",
          watermarkLogoUrl: "",
          emergencyName: "",
          emergencyAddress: "",
          emergencyMobileNumber: "",
          verifiedIds: [],
          dateIssued: authMultiplePolicy[0].mediflexId.dateIssued || "",
          payor: "MEDIFLEX",
          accountNumber: memberAccountDetails?.accountNumber?.toString() || "-",
          accountType: memberAccountDetails?.accountType || "-",
          principalName: memberAccountDetails?.principalName || "",
          policyNumber: memberAccountDetails?.policyNumber?.toString() || "-",
          showID: authMultiplePolicy[0].mediflexId.cardNumber,
          nameOnCard:
            authMultiplePolicy[0].mediflexId.personalInfo?.nameOnCard ?? "",
          coverageStartDate: memberAccountDetails?.coverageStartDate || "-",
          coverageEndDate: memberAccountDetails?.coverageEndDate || "-",
          maximumCoverageLimit:
            memberAccountDetails?.maxCoverageLimit?.toString() || "-",
          plan: {
            code: memberAccountDetails?.plan?.code || "-",
            description: memberAccountDetails?.plan?.description || "-",
            addOn: memberAccountDetails?.plan?.addOn || "-",
          },
          dependents: memberAccountDetails?.dependentNames || [],
          relationship: memberAccountDetails?.relationship || "",
        }
      : null;

    const payorIds =
      authMultiplePolicy?.[0]?.payorId?.map((item) => ({
        faceUrl: "",
        id: item.cardNumber,
        payorType: item.type,
        firstName: "",
        middleName: "",
        lastName: "",
        suffix: "",
        cardNumber: item.cardNumber,
        gender: item.memberInfo?.gender ?? "",
        dateOfBirth: item.memberInfo?.dateOfBirth ?? "",
        streetAddress: "",
        barangay: "",
        cityMunicipality: "",
        province: "",
        zipCode: "",
        emailAddress: "",
        mobileNumber: "",
        eSign: "",
        employmentCompany: "",
        employeeNumber: "",
        employeePosition: "",
        dateHired: "",
        employmentType: "",
        orgContactNumber: "",
        orgAddress: "",
        authorizedESig: "",
        authorizedSignatory: "",
        logoUrl: "",
        watermarkLogoUrl: "",
        emergencyName: "",
        emergencyAddress: "",
        emergencyMobileNumber: "",
        verifiedIds: [],
        dateIssued: item.dateIssued || "",
        payor: item.type === "OONA" ? "OONA INSURANCE" : item.type,
        accountNumber: item.benefitsInformation?.policyNo ?? "",
        accountType: item.benefitsInformation?.accountType ?? "",
        principalName: item.benefitsInformation?.principalName ?? "",
        policyNumber: item.benefitsInformation?.policyNo ?? "",
        showID: item.cardNumber,
        nameOnCard: item.memberInfo?.nameOnCard ?? "",
        coverageStartDate: item.benefitsInformation?.coverageStartDate ?? "",
        coverageEndDate: item.benefitsInformation?.coverageEndDate ?? "",
        maximumCoverageLimit:
          item.benefitsInformation?.maximumCoverageLimit ?? "",
        plan: {
          code: item.benefitsInformation?.plan?.code ?? "",
          description: item.benefitsInformation?.plan?.description ?? "",
          addOn: item.benefitsInformation?.plan?.addOn ?? "",
        },
        dependents: item.benefitsInformation?.dependents || [],
        relationship: item.benefitsInformation?.relationship || "",
      })) ?? [];

    return !isPayor ? [mediflex, ...payorIds] : payorIds;
  }, [authMultiplePolicy, memberAccountDetails]);

  const handleClickDetails = (selectedIndex: number) => {
    //const cardsPerPage = 3; // Since we're showing 3 cards per page
    // const actualIndex = (page - 1) * cardsPerPage + selectedIndex;
    const transformedCards = cards.map((card) => ({
      ...card,
      type: "MemberCard" as const,
    }));

    showDialog({
      dialogComponent: (
        <MNViewMemberCardDetails
          cards={transformedCards}
          memberDataArray={transform.filter((item) => item !== null)}
          initialIndex={selectedIndex + 1}
        />
      ),
      hideCloseBtn: true,
    });
  };

  return (
    <div className={`principal-id-widget ${breakpoint}`}>
      {cards.map((card, index) => {
        return (
          <div className="principal-card-widget" key={index}>
            <div
              className="principal-card-container"
              onClick={() => {
                // if (card.externalId) {
                //   handleClickDetails(index);
                // }
                handleClickDetails(index);
              }}
            >
              {card.type !== "PHI" ? (
                <MemberCard
                  data={{
                    // firstName: card?.firstName,
                    // lastName: card?.lastName,
                    // middleName: card?.middleName,
                    nameOnCard: card?.nameOnCard,
                    cardNumber: card?.idNo,
                    policyNumber: card?.policyNumber,
                    accountType: "MemberCard",
                    logoUrl: authUser?.account.logoUrl ?? "",
                    watermarkLogoUrl: authUser?.account.watermarkLogoUrl ?? "",
                    employmentCompany:
                      card && card?.accountName
                        ? card?.accountName
                        : authUser &&
                          authUser?.account &&
                          authUser?.account.name
                        ? authUser?.account.name
                        : "",
                    principalName: memberAccountDetails?.principalName ?? "",
                    relationship: memberAccountDetails?.relationship ?? "",
                  }}
                  mode="widget"
                />
              ) : (
                <>
                  {card.frontIdUrl && !isEmpty(card.frontIdUrl) && (
                    <IonImg className="mm-id" src={card.frontIdUrl || ""} />
                  )}
                </>
              )}
            </div>
            <div className="principal-widget">
              <div className="di-label-logo-btn-cntnr">
                <div className="di-label-logo">
                  <IonLabel className="di-id-label">
                    {card.type === "" ? 
                      "Mediflex ID"
                      : card.description &&
                      !isEmpty(authUser?.employmentInformation)
                        ? card.description
                        : authUser &&
                          authUser?.accountDetails &&
                          authUser?.accountDetails?.payor
                        ? 
                        card.type === "PHI" ?
                        card.description + " ID" :
                        authUser?.accountDetails?.payor?.description
                        : authUser?.account.name}
                  </IonLabel>
                  {/* {card.dateVerified && (
                    <div className="di-verified">
                      Verified
                      <VerifiedIcon className="verified-icon" />
                    </div>
                  )} */}

                  <div className="di-verified">
                    Verified
                    <VerifiedIcon className="verified-icon" />
                  </div>
                </div>
              </div>
              <div className="di-details-contents">
                {/* {card.accountName &&
                  (card.accountNumber || card.policyNumber) &&
                  !isEmpty(card) && (
                    <MNKeyValuePair
                      keyText={isOona ? "Policy Number" : "Account Number"}
                      value={
                        isOona
                          ? card.accountName &&
                            card.policyNumber &&
                            !isEmpty(card.policyNumber)
                            ? card.policyNumber
                            : "-"
                          : card.accountName &&
                            card.accountNumber &&
                            !isEmpty(card.accountNumber)
                          ? maskNumber(card.accountNumber)
                          : "-"
                      }
                    />
                  )} */}
                {(card.accountNumber || card.policyNumber) &&
                  !isEmpty(card) && (
                    <MNKeyValuePair
                      keyText={card.type === "" ? "Account Number" : "Policy Number"}
                      value={
                        card.type === ""
                          ? card.accountNumber && !isEmpty(card.accountNumber)
                            ? card.accountNumber
                            : "-"
                          : card.policyNumber && !isEmpty(card.policyNumber)
                          ? maskNumber(card.policyNumber)
                          : "-"
                      }
                    />
                  )}
                <MNKeyValuePair
                  keyText={"Card Number"}
                  value={maskNumber(card.idNo)}
                />
                <MNKeyValuePair
                  keyText="Date Verified"
                  value={
                    card.dateVerified && dayjs(card.dateVerified).isValid()
                      ? dayjs(card.dateVerified).format(DEFAULT_DATE_FORMAT)
                      : "-"
                  }
                />
                {card.type === "PHI" && (
                  <div className="mn-flex column gap-8">
                    <div className="id-card-photo-display">
                      ID Photos
                    </div>
                    <div className="mn-flex gap-8 id-photo">
                      {card.frontIdUrl &&
                        !isEmpty(card.frontIdUrl) && (
                          <MNThumbnailPhotoPreview
                            image={card.frontIdUrl || ""}
                            title={card.description}
                            className="profile-image-thumbnails"
                          />
                        )}
                      {card.backIdUrl &&
                        !isEmpty(card.backIdUrl) && (
                          <MNThumbnailPhotoPreview
                            image={card.backIdUrl || ""}
                            title={card.description}
                            className="profile-image-thumbnails"
                          />
                        )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default memo(IdWidgetMultiplePolicy);
