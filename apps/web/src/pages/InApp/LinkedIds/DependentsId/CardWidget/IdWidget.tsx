import "./IdWidget.scss";
import { memo } from "react";
import { IonLabel } from "@ionic/react";
import { VerifiedIcon } from "assets/index";
import { useBreakpoint } from "utils/global";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useMNDialogStore } from "components/MNDialog/store";
import ROUTES_URL from "routes/constants/routes";
import { iDependentId } from "types/User/users";
import { copyToClipboard } from "utils/lib/common";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { useMutation } from "@tanstack/react-query";
import { dependentIdGenerateToken } from "services/dependentId";
import MemberCard from "../../../Home/EmployeeView/MemberCard/MemberCard";
import { DEFAULT_DATE_FORMAT } from "../../../../../utils/lib/validations";
import dayjs from "dayjs";
import MNActionCell from "../../../../../components/Table/MNActionCell/MNActionCell";
import { isEmpty } from "lodash";
import { useAuthStore } from "../../../../../stores/global/auth";
import DependentCardDetails, {
  iDependentCardThumbnail,
} from "../DependentCardDetails/DependentCardDetails";
import { AxiosError } from "axios";
import WarningLogOut, { sessionTimeOut } from "routes/WarningLogOut";
// import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";

interface IdWidgetProps {
  cards: iDependentId[];
}

const IdWidget: React.FC<IdWidgetProps> = ({ cards }) => {
  const breakpoint = useBreakpoint();
  const { showDialog } = useMNDialogStore();
  // const { isOona } = useSubdomainStore();
  const { authUser } = useAuthStore();

  const copyGeneratedURL = useMutation({
    mutationFn: (cardNo: string) =>
      dependentIdGenerateToken({ cardNo: cardNo }),
    onSuccess: (generatedTokenData, cardNo) => {
      // const baseUrl = import.meta.env.VITE_APP_URL;
      const baseUrl = window.location.origin;
      const url = `${baseUrl}/${ROUTES_URL.idFullDetails
        .replace(/^\//, "")
        .replace(":dependentToken", generatedTokenData.dependent_token)
        .replace(":cardNo", cardNo)}`;

      copyToClipboard(url);
      showToast("success", { message: "Digital ID Link Copied" });
      // console.log("Dependent Digital ID URL copied:", url);
    },
    onError: (error) => {
      // console.error("Failed to generate token:", err);
      showToast("error", { message: "Unable to copy link, please try again" });
      const respError = (error as unknown as AxiosError).response?.data as {
        message: string;
        statusCode: number;
      };
      if (respError.statusCode === 440) {
        showDialog({
          dialogComponent: (
            <WarningLogOut
              title={sessionTimeOut.title}
              label={sessionTimeOut.label}
            />
          ),
          hideCloseBtn: true,
        });
      }
    },
  });

  const handleClickDetails = (selectedIndex: number) => {
    showDialog({
      dialogComponent: (
        <DependentCardDetails
          cards={
            cards.map((card) => {
              return {
                frontSrc: card.frontIdUrl ?? "",
                type: "DependentCard",
                data: card,
                idCardType: card.idCardType,
                // externalId: card.externalId ?? "",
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
                handleClickDetails(index);
              }}
            >
              <MemberCard
                data={{
                  nameOnCard: card?.nameOnCard,
                  cardNumber: card?.idNo,
                  principalName: card?.principalName,
                  policyNumber: card?.policyNumber,
                  accountType: "Dependent",
                  cardLogo: card?.cardLogo,
                  cardBackground: card?.cardBackground,
                  watermarkLogoUrl: authUser?.account.watermarkLogoUrl ?? "",
                  employmentCompany:
                    card && card?.accountName
                      ? card?.accountName
                      : authUser && authUser?.account && authUser?.account.name
                      ? authUser?.account.name
                      : "",
                  idCardType: card.type,
                }}
                mode="widget"
                type={card.type}
              />
            </div>
            <div className="dependent-widget">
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
                  {card.dateVerified && (
                    <div className="di-verified">
                      Verified
                      <VerifiedIcon className="verified-icon" />
                    </div>
                  )}
                </div>

                <MNActionCell
                  className="side-acn-btn"
                  btnActionItems={[
                    {
                      label: "Copy Digital ID Link",
                      className: "side-dropdown-item",
                      onClickFn: () => {
                        if (card?.idNo) {
                          copyGeneratedURL.mutate(card.idNo);
                        } else {
                          console.warn("No external ID found");
                        }
                      },
                    },
                  ]}
                />
              </div>
              <div className="di-details-contents">
                {card.accountName ||
                  ((card.accountNumber || card.policyNumber) &&
                    !isEmpty(card) && (
                      <MNKeyValuePair
                        keyText={
                          card.type === "OONA"
                            ? "Policy Number"
                            : "Account Number"
                        }
                        value={
                          card.type === "OONA"
                            ? card.accountName ||
                              (card.policyNumber && !isEmpty(card.policyNumber))
                              ? card.policyNumber
                              : "-"
                            : card.accountName ||
                              (card.accountNumber &&
                                !isEmpty(card.accountNumber))
                            ? card.accountNumber
                            : "-"
                        }
                      />
                    ))}
                <MNKeyValuePair keyText={"Card Number"} value={card.idNo} />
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

export default memo(IdWidget);
