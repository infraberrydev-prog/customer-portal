import "./IdWidgetMultiplePolicy.scss";
import { memo } from "react";
import { IonImg, IonLabel } from "@ionic/react";
import { VerifiedIcon } from "assets/index";
import { isEmpty } from "lodash";
import { useBreakpoint } from "utils/global";
import { useAuthStore } from "stores/global/auth";
import { useMNDialogStore } from "components/MNDialog/store";
// import { useMNPagination } from "utils/hooks/useMNPagination";
// import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { MemberDataForm } from "pages/InApp/Home/EmployeeView/MemberCard/provider";
import { formatCardNumberSpace } from "utils/lib/common";
import { DEFAULT_DATE_FORMAT } from "utils/lib/validations";
import dayjs from "dayjs";
import MemberCard from "pages/InApp/Home/EmployeeView/MemberCard/MemberCard";
import MNViewMemberCardDetails from "components/MNStackedCard/MNViewMemberCardDetails/MNViewMemberCardDetails";
import MNThumbnailPhotoPreview from "components/MNThumbnailPhotoPreview/MNThumbnailPhotoPreview";
import { DEMO_PAYOR_NAME, IS_DEMO } from "types/Global/constants";

interface IdWidgetProps {
  cards: MemberDataForm[];
}

const IdWidgetMultiplePolicy: React.FC<IdWidgetProps> = ({ cards }) => {
  const breakpoint = useBreakpoint();
  const { showDialog } = useMNDialogStore();
  const { authUser } = useAuthStore();

  const handleClickDetails = (selectedIndex: number) => {
    // const cardsPerPage = 3; // Since we're showing 3 cards per page
    // const actualIndex = (page - 1) * cardsPerPage + selectedIndex;
    showDialog({
      dialogComponent: (
        <MNViewMemberCardDetails
          cards={cards}
          memberDataArray={cards.filter((item) => item !== null)}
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
              {card.idCardType !== "PHI" ? (
                <MemberCard
                  data={{
                    nameOnCard: card?.nameOnCard,
                    cardNumber: card?.cardNumber,
                    policyNumber: card?.policyNumber,
                    accountType: "MemberCard",
                    cardLogo: card?.cardLogo,
                    cardBackground: card?.cardBackground,
                    cardWatermark: card?.idCardType?.toLowerCase() === "oona"   // TODO: revise to actual watermark
                      ? card?.cardWatermark 
                      : card?.cardLogo,    
                    employmentCompany:
                      authUser && authUser?.account && authUser?.account.name
                        ? authUser?.account.name
                        : "",
                    principalName: card?.principalName ?? "",
                    relationship: "",
                  }}
                  mode="widget"
                  type={card.idCardType}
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
                    {card?.idCardType?.toLowerCase() === "mediflex"
                      ? card.employmentCompany 
                        ? card.employmentCompany 
                        : "Medilink Network Inc."
                          : IS_DEMO
                            ? DEMO_PAYOR_NAME
                            : card?.idCardType?.toLowerCase() === "oona"
                              ? "Oona"
                              : card.idCardType === "PHI"
                                ? "PhilHealth ID"
                                : card.idCardType
                    }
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
                        card.idCardType === "mediflex"
                          ? "Account Number"
                          : "Policy Number"
                      }
                      value={
                        card.idCardType === "mediflex"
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
                    card.idCardType !== "PHI"
                      ? formatCardNumberSpace(card.cardNumber)
                      : card.cardNumber
                  }
                />
                <MNKeyValuePair
                  keyText="Date Verified"
                  value={
                    card.dateVerified && dayjs(card.dateVerified).isValid()
                      ? dayjs(card.dateVerified)
                          .format(DEFAULT_DATE_FORMAT)
                          .toUpperCase()
                      : "-"
                  }
                />
                {card.idCardType === "PHI" && (
                  <div className="mn-flex column gap-8">
                    <div className="id-card-photo-display">ID Photos</div>
                    <div className="mn-flex gap-8 id-photo">
                      {card.frontIdUrl && !isEmpty(card.frontIdUrl) && (
                        <MNThumbnailPhotoPreview
                          image={card.frontIdUrl || ""}
                          title={card.nameOnCard} // description
                          className="profile-image-thumbnails"
                        />
                      )}
                      {card.backIdUrl && !isEmpty(card.backIdUrl) && (
                        <MNThumbnailPhotoPreview
                          image={card.backIdUrl || ""}
                          title={card.nameOnCard} // description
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
