import "./DependentIdsContainer.scss";
import { IonLabel } from "@ionic/react";
import { VerifiedIcon } from "assets/index";
import { isEmpty } from "lodash";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";
import { formatCardNumberSpace, formatToTitleCase } from "utils/lib/common";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { CardTypes } from "components/MNStackedCard/MNStackedCard";
import { MediflexCard, PayorCard } from "pages/InApp/Home/EmployeeView/provider";
import { DEFAULT_DATE_FORMAT } from "utils/lib/validations";
import { DEMO_PAYOR_NAME, IS_DEMO } from "types/Global/constants";
import dayjs from "dayjs";
import MNActionCell from "components/Table/MNActionCell/MNActionCell";
import ShareDigitalIdDialog from "../ShareDigitalIdDialog/ShareDigitalIdDialog";

const DependentIdsContainer = ({ 
  card,
  cardDisplay,
}: {
  card: MediflexCard | PayorCard,
  cardDisplay: CardTypes,
}) => {
  const breakpoint = useBreakpoint();
  const { showDialog } = useMNDialogStore();

  const mediflexContainer = (card: MediflexCard) => (
    <div className="dependent-ids-container mediflex">
      <div className="dependent-ids-header">
        <div className="mn-flex row">
          <IonLabel className="dependent-ids-title widget">
            {card.employmentCompany
              ? card.employmentCompany
              : "Medilink Network Inc."
            }
          </IonLabel>
          <div className="dependent-ids-verified">
            Verified
            <VerifiedIcon className="verified-icon" />
          </div>
        </div>
      </div>
      <div className="dependent-ids-details-contents">
        <MNKeyValuePair
          keyText="Card Number"
          value={formatCardNumberSpace(card.cardNumber)}
        />
        <MNKeyValuePair
          keyText="Date Verified"
          value={dayjs(card.dateVerified).isValid()
            ? dayjs(card.dateVerified)
                .format(DEFAULT_DATE_FORMAT)
                .toUpperCase()
            : "-"
          }
        />
      </div>
    </div>
  );

  const principalPayorContainer = (card: PayorCard) => (
    <div className="dependent-ids-container payor">
      <div className="dependent-ids-header">
        <div className="mn-flex row">
          <IonLabel className="dependent-ids-title widget">
            {IS_DEMO ? DEMO_PAYOR_NAME : formatToTitleCase(card?.idCardType)}
          </IonLabel>
          <div className="dependent-ids-verified">
            Verified
            <VerifiedIcon className="verified-icon" />
          </div>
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
      <div className="dependent-ids-details-contents">
        <MNKeyValuePair
          keyText={"Policy Number"}
          value={!isEmpty(card.policyNumber) ? card.policyNumber : "-"}
        />
        <MNKeyValuePair
          keyText="Card Number"
          value={formatCardNumberSpace(card.cardNumber)}
        />
        <MNKeyValuePair
          keyText="Date Verified"
          value={dayjs(card.dateVerified).isValid()
            ? dayjs(card.dateVerified)
                .format(DEFAULT_DATE_FORMAT)
                .toUpperCase()
            : "-"
          }
        />
      </div>
    </div>
  );

  return (
    <div className={`dependent-ids-widget-container ${breakpoint}`}>
      {(cardDisplay === "MemberCard") && (card.idCardType === "mediflex") && mediflexContainer(card as MediflexCard)}
      {(cardDisplay === "MemberCard") && (card.idCardType !== "mediflex") && principalPayorContainer(card as PayorCard)}
    </div>
  );
};

export default DependentIdsContainer;
