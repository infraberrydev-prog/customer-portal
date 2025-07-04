import "./IdWidgetMultiplePolicy.scss";
import { memo } from "react";
import { IonLabel } from "@ionic/react";
import { VerifiedIcon } from "assets/index";
import { useBreakpoint } from "utils/global";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useMNDialogStore } from "components/MNDialog/store";
import { iPrincipalMultipleId } from "types/User/users";
import { maskNumber } from "utils/lib/common";
import dayjs from "dayjs";
import { isEmpty } from "lodash";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import { useAuthStore } from "stores/global/auth";

import DependentCardDetails, {
  iDependentCardThumbnail,
} from "../../DependentsId/DependentCardDetails/DependentCardDetails";
import { DEFAULT_DATE_FORMAT } from "utils/lib/validations";
import MemberCard from "pages/InApp/Home/EmployeeView/MemberCard/MemberCard";

interface IdWidgetProps {
  cards: iPrincipalMultipleId[];
}

const IdWidgetMultiplePolicy: React.FC<IdWidgetProps> = ({ cards }) => {
  const breakpoint = useBreakpoint();
  const { showDialog } = useMNDialogStore();
  const { isOona } = useSubdomainStore();
  const { authUser } = useAuthStore();

  //   const copyGeneratedURL = useMutation({
  //     mutationFn: (externalId: string) =>
  //       dependentIdGenerateToken({ dependentExternalId: externalId }),
  //     onSuccess: (generatedTokenData, externalId) => {
  //       // const baseUrl = import.meta.env.VITE_APP_URL;
  //       const baseUrl = window.location.origin;
  //       const url = `${baseUrl}/${ROUTES_URL.idFullDetails
  //         .replace(/^\//, "")
  //         .replace(":dependentToken", generatedTokenData.dependent_token)
  //         .replace(":dependentExternalId", externalId)}`;

  //       copyToClipboard(url);
  //       showToast("success", { message: "Digital ID Link Copied" });
  //       // console.log("Dependent Digital ID URL copied:", url);
  //     },
  //     onError: (err) => {
  //       console.error("Failed to generate token:", err);
  //       showToast("error", { message: "Unable to copy link, please try again" });
  //     },
  //   });

  const handleClickDetails = (selectedIndex: number) => {
    showDialog({
      dialogComponent: (
        <DependentCardDetails
          cards={
            cards.map((card) => {
              return {
                frontSrc: card.frontIdUrl ?? "",
                type: "DependentCard",
                externalId: card.externalId ?? "",
              };
            }) as iDependentCardThumbnail[]
          }
          selectedIndex={selectedIndex + 1}
        />
      ),
      hideCloseBtn: true,
    });
  };

  return (
    <div className={`dependents-id-widget ${breakpoint}`}>
      {cards.map((card, index) => {
        return (
          <div className="dependent-card-widget" key={index}>
            <div
              className="dependent-card-container"
              onClick={() => {
                if (card.externalId) {
                  handleClickDetails(index);
                }
              }}
            >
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
                      : authUser && authUser?.account && authUser?.account.name
                      ? authUser?.account.name
                      : "",
                }}
                mode="widget"
              />
            </div>
            <div className="dependent-widget">
              <div className="di-label-logo-btn-cntnr">
                <div className="di-label-logo">
                  <IonLabel className="di-id-label">
                    {card.description &&
                    !isEmpty(authUser?.employmentInformation)
                      ? card.description
                      : authUser &&
                        authUser?.accountDetails &&
                        authUser?.accountDetails?.payor
                      ? authUser?.accountDetails?.payor?.description
                      : authUser?.account.name}
                  </IonLabel>
                  {card.dateVerified && (
                    <div className="di-verified">
                      Verified
                      <VerifiedIcon className="verified-icon" />
                    </div>
                  )}
                </div>
              </div>
              <div className="di-details-contents">
                {card.accountName &&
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
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default memo(IdWidgetMultiplePolicy);
