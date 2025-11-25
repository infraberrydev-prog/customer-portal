import "./IdWidget.scss";
import { memo } from "react";
import { IonLabel } from "@ionic/react";
import { VerifiedIcon } from "assets/index";
import { useBreakpoint } from "utils/global";
import { useAuthStore } from "stores/global/auth";
import { useMNDialogStore } from "components/MNDialog/store";
import { isEmpty } from "lodash";
import { formatCardNumberSpace } from "utils/lib/common";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { MemberDataForm } from "pages/InApp/Home/EmployeeView/MemberCard/provider";
import { DEFAULT_DATE_FORMAT } from "../../../../../utils/lib/validations";
import dayjs from "dayjs";
import MemberCard from "pages/InApp/Home/EmployeeView/MemberCard/MemberCard";
import MNActionCell from "../../../../../components/Table/MNActionCell/MNActionCell";
import DependentCardDetails, {
  iDependentCardThumbnail,
} from "../DependentCardDetails/DependentCardDetails";
import ShareDigitalIdDialog from "../ShareDigitalIdDialog/ShareDigitalIdDialog";
import { DEMO_PAYOR_NAME, IS_DEMO } from "types/Global/constants";

interface IdWidgetProps {
  cards: MemberDataForm[];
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
                frontIdUrl: "",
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
                  cardNumber: card?.cardNumber,
                  principalName: card?.principalName,
                  policyNumber: card?.policyNumber,
                  accountType: "Dependent",
                  cardLogo: card?.cardLogo,
                  cardBackground: card?.cardBackground,
                  cardWatermark: card?.cardWatermark,
                  employmentCompany:
                    authUser && authUser?.account && authUser?.account.name
                      ? authUser?.account.name
                      : "",
                  idCardType: card.idCardType,
                }}
                mode="widget"
                type={card.idCardType}
              />
            </div>
            <div className="dependent-widget">
              <div className="di-label-logo-btn-cntnr">
                <div className="di-label-logo">
                  <IonLabel className="di-id-label">
                    {card.idCardType === "mediflex"
                      ? "Mediflex ID"
                      : IS_DEMO
                      ? DEMO_PAYOR_NAME
                      : card.idCardType.toLowerCase() === "oona"
                      ? "Oona"
                      : card.type.toUpperCase()}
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
                        if (!card?.cardNumber) return;

                        showDialog({
                          dialogComponent: (
                            <ShareDigitalIdDialog pCardNo={card.cardNumber} />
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
                          card.idCardType === "OONA" || IS_DEMO
                            ? "Policy Number"
                            : "Account Number"
                        }
                        value={
                          card.idCardType === "OONA" || IS_DEMO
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
                  value={formatCardNumberSpace(card.cardNumber)}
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
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default memo(IdWidget);
