import "./VerifiedIdsContainer.scss";
import { IonLabel } from "@ionic/react";
import { VerifiedIcon } from "assets/index";
import { isEmpty } from "lodash";
import { useBreakpoint } from "utils/global";
import { formatCardNumberSpace, formatToTitleCase } from "utils/lib/common";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { CardTypes } from "components/MNStackedCard/MNStackedCard";
import { MediflexCard, OtherCards, PayorCard, ReferralCards } from "pages/InApp/Home/EmployeeView/provider";
import { DEFAULT_DATE_FORMAT } from "utils/lib/validations";
import { DEMO_PAYOR_NAME, IS_DEMO } from "types/Global/constants";
import dayjs from "dayjs";
import MNThumbnailPhotoPreview from "components/MNThumbnailPhotoPreview/MNThumbnailPhotoPreview";

const VerifiedIdsContainer = ({ 
  card,
  cardDisplay,
}: {
  card: MediflexCard | PayorCard | OtherCards | ReferralCards,
  cardDisplay: CardTypes,
}) => {
  const breakpoint = useBreakpoint();

  const mediflexContainer = (card: MediflexCard) => (
    <div className="verified-ids-container mediflex">
      <div className="verified-ids-header">
        <IonLabel className="verified-ids-title widget">
          {card.employmentCompany
            ? card.employmentCompany
            : "Mediflex ID"
          }
        </IonLabel>
        <div className="verified-ids-verified">
          Verified
          <VerifiedIcon className="verified-icon" />
        </div>
      </div>
      <div className="verified-ids-details-contents">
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
    <div className="verified-ids-container payor">
      <div className="verified-ids-header">
        <IonLabel className="verified-ids-title widget">
          {IS_DEMO ? DEMO_PAYOR_NAME : formatToTitleCase(card?.idCardType)}
        </IonLabel>
        <div className="verified-ids-verified">
          Verified
          <VerifiedIcon className="verified-icon" />
        </div>
      </div>
      <div className="verified-ids-details-contents">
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

  const verifiedOtherContainer = (card: OtherCards) => (
    <div className="verified-ids-container other">
      <div className="verified-ids-header">
        <IonLabel className="verified-ids-title widget">
          {card.description}
        </IonLabel>
        <div className="verified-ids-verified">
          Verified
          <VerifiedIcon className="verified-icon" />
        </div>
      </div>
      <div className="verified-ids-details-contents">
        <MNKeyValuePair
          keyText="Card Number"
          value={formatCardNumberSpace(card.idNo)}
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
        <div className="mn-flex column gap-8">
          <div className="other-card-title">ID Photos</div>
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
      </div>
    </div>
  );

  const referralContainer = (card: ReferralCards) => (
    <div className="verified-ids-container referral">
      <div className="verified-ids-header">
        <IonLabel className="verified-ids-title widget">
          {card.catalog.name}
        </IonLabel>
        <div className="verified-ids-verified">
          Verified
          <VerifiedIcon className="verified-icon" />
        </div>
      </div>
      <div className="verified-ids-details-contents">
        <MNKeyValuePair
          keyText={"Date Verified"}
          value={dayjs(card.catalog.dateIssued).isValid()
            ? dayjs(card.catalog.dateIssued)
                .format(DEFAULT_DATE_FORMAT)
                .toUpperCase()
            : "-"
          }
        />
      </div>
    </div>
  );

  return (
    <div className={`verified-ids-widget-container ${breakpoint}`}>
      {(cardDisplay === "MemberCard") && ((card as MediflexCard).idCardType === "mediflex") && mediflexContainer(card as MediflexCard)}
      {(cardDisplay === "MemberCard") && ((card as PayorCard).idCardType !== "mediflex") && principalPayorContainer(card as PayorCard)}
      {cardDisplay === "OtherCard" && verifiedOtherContainer(card as OtherCards)}
      {cardDisplay === "ReferralCard" && referralContainer(card as ReferralCards)}
    </div>
  );
};

export default VerifiedIdsContainer;
