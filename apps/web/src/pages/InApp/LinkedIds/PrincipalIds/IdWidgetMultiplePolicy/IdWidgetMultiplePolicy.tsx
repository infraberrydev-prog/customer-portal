import "./IdWidgetMultiplePolicy.scss";
import { memo, useMemo } from "react";
import { IonImg, IonLabel } from "@ionic/react";
import { VerifiedIcon } from "assets/index";
import { useBreakpoint } from "utils/global";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useMNDialogStore } from "components/MNDialog/store";
import { iPrincipalMultipleId } from "types/User/users";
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
import { CardTypes } from "components/MNStackedCard/MNStackedCard";
import { formatCardNumberSpace } from "utils/lib/common";

interface IdWidgetProps {
  cards: iPrincipalMultipleId[];
}

const IdWidgetMultiplePolicy: React.FC<IdWidgetProps> = ({ cards }) => {
  const breakpoint = useBreakpoint();
  const { showDialog } = useMNDialogStore();
  // const { isOona } = useSubdomainStore();
  const { authUser, authMultiplePolicy, isPayor } = useAuthStore();
  const { memberAccountDetails } = useMemberAccountDetailsStore();

  const transform = useMemo(() => {
    if (!authMultiplePolicy) return [];

    const mediflex = authMultiplePolicy?.[0]?.mediflexId
      ? {
          faceUrl: "",
          idNo: authMultiplePolicy[0].mediflexId.cardNumber,
          id: authMultiplePolicy[0].mediflexId.personalInfo.externalId,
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
          cardLogo: authMultiplePolicy[0].mediflexId.cardLogo,
          cardBackground: authMultiplePolicy[0].mediflexId.cardBackground,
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
          statusMovementDate: memberAccountDetails?.statusMovementDate || "-",
          maximumCoverageLimit:
            memberAccountDetails?.maxCoverageLimit?.toString() || "-",
          plan: {
            code: memberAccountDetails?.plan?.code || "-",
            description: memberAccountDetails?.plan?.description || "-",
            addOn: memberAccountDetails?.plan?.addOn || "-",
          },
          dependents: memberAccountDetails?.dependentNames || [],
          relationship: memberAccountDetails?.relationship || "",
          status: memberAccountDetails?.status || undefined,
          idCardType: authMultiplePolicy[0].mediflexId.type,
        }
      : null;

    const payorIds =
      authMultiplePolicy?.[0]?.payorId?.map((item) => ({
        faceUrl: "",
        idNo: item.cardNumber,
        id: item.memberInfo.externalId,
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
        cardLogo: item.cardLogo,
        cardBackground: item.cardBackground,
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
        statusMovementDate: item.benefitsInformation?.statusMovementDate ?? "",
        maximumCoverageLimit:
          item.benefitsInformation?.maximumCoverageLimit ?? "",
        plan: {
          code: item.benefitsInformation?.plan?.code ?? "",
          description: item.benefitsInformation?.plan?.description ?? "",
          addOn: item.benefitsInformation?.plan?.addOn ?? "",
        },
        dependents: item.benefitsInformation?.dependents || [],
        relationship: item.benefitsInformation?.relationship || "",
        status: item.benefitsInformation?.status || undefined,
        idCardType: item.type,
      })) ?? [];

    const phiIDs =
      cards
        ?.filter((item) => item.type === "PHI")
        .map((item) => ({
          faceUrl: "",
          idNo: item.idNo || "",
          id: item.id || "",
          payorType: item.type || "",
          firstName: "",
          middleName: "",
          lastName: "",
          suffix: "",
          cardNumber: item.idNo || "",
          gender: "",
          dateOfBirth: "",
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
          cardLogo: "",
          cardBackground: "",
          watermarkLogoUrl: "",
          emergencyName: "",
          emergencyAddress: "",
          emergencyMobileNumber: "",
          verifiedIds: [],
          dateIssued: item.dateVerified || "",
          payor: item.description || "PHI",
          accountNumber: item.accountNumber || "-",
          accountType: "OtherCard",
          principalName: "",
          policyNumber: "-",
          showID: item.idNo || "",
          nameOnCard: item.nameOnCard || "",
          coverageStartDate: "",
          coverageEndDate: "",
          statusMovementDate: "",
          maximumCoverageLimit: "",
          plan: {
            code: "",
            description: "",
            addOn: "",
          },
          dependents: [],
          relationship: "",
          frontSrc: item.frontIdUrl || "",
          status: undefined,
          idCardType: "",
        })) ?? [];

    return !isPayor
      ? [mediflex, ...payorIds, ...phiIDs].filter(Boolean)
      : [...payorIds, ...phiIDs].filter(Boolean);
  }, [authMultiplePolicy, memberAccountDetails]);

  const handleClickDetails = (selectedIndex: number) => {
    //const cardsPerPage = 3; // Since we're showing 3 cards per page
    // const actualIndex = (page - 1) * cardsPerPage + selectedIndex;
    const transformedCards = cards.map((card) => {
      if (card.type === "PHI") {
        return {
          ...card,
          type: "OtherCard" as CardTypes,
          frontSrc: card.frontIdUrl || "",
          backSrc: card.backIdUrl || "",
        };
      } else {
        return {
          ...card,
          type: "MemberCard" as CardTypes,
          idCardType: card.idCardType || "",
        };
      }
    });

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
                handleClickDetails(index);
              }}
            >
              {card.type !== "PHI" ? (
                <MemberCard
                  data={{
                    nameOnCard: card?.nameOnCard,
                    cardNumber: card?.idNo,
                    policyNumber: card?.policyNumber,
                    accountType: "MemberCard",
                    cardLogo: card?.cardLogo,
                    cardBackground: card?.cardBackground,
                    watermarkLogoUrl: authUser?.account.watermarkLogoUrl ?? "",
                    employmentCompany:
                      card && card?.accountName
                        ? card?.accountName
                        : authUser &&
                          authUser?.account &&
                          authUser?.account.name
                        ? authUser?.account.name
                        : "",
                    principalName: card?.principalName ?? "",
                    relationship: memberAccountDetails?.relationship ?? "",
                  }}
                  mode="widget"
                  type={card.type}
                />
              ) : (
                <>
                  {card.frontIdUrl && !isEmpty(card.frontIdUrl) && (
                    <div className="mm-id-wrapper">
                      <IonImg className="mm-id" src={card.frontIdUrl || ""} />
                    </div>
                  )}
                </>
              )}
            </div>
            <div className="principal-widget">
              <div className="di-label-logo-btn-cntnr">
                <div className="di-label-logo">
                  <IonLabel className="di-id-label">
                    {card.type === ""
                      ? "Mediflex ID"
                      : card.type === "OONA"
                      ? "Oona"
                      : card.description &&
                        !isEmpty(authUser?.employmentInformation)
                      ? card.description
                      : authUser &&
                        authUser?.accountDetails &&
                        authUser?.accountDetails?.payor
                      ? card.type === "PHI"
                        ? card.description + " ID"
                        : authUser?.accountDetails?.payor?.description
                      : authUser?.account.name}
                  </IonLabel>

                  <div className="di-verified">
                    Verified
                    <VerifiedIcon className="verified-icon" />
                  </div>
                </div>
              </div>
              <div className="di-details-contents">
                {(card.accountNumber || card.policyNumber) &&
                  !isEmpty(card) && (
                    <MNKeyValuePair
                      keyText={
                        card.type === "" ? "Account Number" : "Policy Number"
                      }
                      value={
                        card.type === ""
                          ? card.accountNumber && !isEmpty(card.accountNumber)
                            ? card.accountNumber
                            : "-"
                          : card.policyNumber && !isEmpty(card.policyNumber)
                          ? card.policyNumber
                          : "-"
                      }
                    />
                  )}
                <MNKeyValuePair
                  keyText={"Card Number"}
                  value={
                    card.type !== "PHI"
                      ? formatCardNumberSpace(card.idNo)
                      : card.idNo
                  }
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
                    <div className="id-card-photo-display">ID Photos</div>
                    <div className="mn-flex gap-8 id-photo">
                      {card.frontIdUrl && !isEmpty(card.frontIdUrl) && (
                        <MNThumbnailPhotoPreview
                          image={card.frontIdUrl || ""}
                          title={card.description}
                          className="profile-image-thumbnails"
                        />
                      )}
                      {card.backIdUrl && !isEmpty(card.backIdUrl) && (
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
