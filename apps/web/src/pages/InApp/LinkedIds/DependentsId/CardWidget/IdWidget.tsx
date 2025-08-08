import "./IdWidget.scss";
import { memo } from "react";
import { IonLabel } from "@ionic/react";
import { VerifiedIcon } from "assets/index";
import { useBreakpoint } from "utils/global";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useMNDialogStore } from "components/MNDialog/store";
import { iDependentId } from "types/User/users";
import MemberCard from "../../../Home/EmployeeView/MemberCard/MemberCard";
import { DEFAULT_DATE_FORMAT } from "../../../../../utils/lib/validations";
import dayjs from "dayjs";
import MNActionCell from "../../../../../components/Table/MNActionCell/MNActionCell";
import { isEmpty } from "lodash";
import { useAuthStore } from "../../../../../stores/global/auth";
import DependentCardDetails, {
  iDependentCardThumbnail,
} from "../DependentCardDetails/DependentCardDetails";
import { formatCardNumberSpace } from "utils/lib/common";
import ShareDigitalIdDialog from "../ShareDigitalIdDialog/ShareDigitalIdDialog";

interface IdWidgetProps {
  cards: iDependentId[];
}

const IdWidget: React.FC<IdWidgetProps> = ({ cards }) => {
  const breakpoint = useBreakpoint();
  const { showDialog } = useMNDialogStore();
  const { authUser } = useAuthStore();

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
                      : authUser?.accountDetails?.payor
                      ? authUser.accountDetails.payor.description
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
                      label: "Share digital ID",
                      className: "side-dropdown-item",
                      onClickFn: () => {
                        if (!card?.idNo) return;

                        showDialog({
                          dialogComponent: (
                            <ShareDigitalIdDialog pCardNo={card.idNo} />
                          ),
                          hideCloseBtn: false,
                        });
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
                <MNKeyValuePair
                  keyText={"Card Number"}
                  value={formatCardNumberSpace(card.idNo)}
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

export default memo(IdWidget);
