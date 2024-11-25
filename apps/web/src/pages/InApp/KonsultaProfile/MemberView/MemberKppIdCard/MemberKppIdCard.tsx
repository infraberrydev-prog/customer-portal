import { IonChip, IonLabel } from "@ionic/react";
import "./MemberKppIdCard.scss";
import { MNButton } from "../../../../../components/MNButton/MNButton";
import {
  CareSpanLogo,
  HeaderLogo,
  KppLogo,
  TaguigLogo,
} from "../../../../../assets";
import { useMNDialogStore } from "components/MNDialog/store";
import MemberCardDialog from "../MemberCardDialog/MemberCardDialog";

const MemberKppIdCard = () => {
  const { showDialog } = useMNDialogStore();

  return (
    <div className="kpp-member-id">
      <div className="id-card-logos">
        <KppLogo />
        <HeaderLogo className="id-mediflex-logo" />
        <CareSpanLogo />
      </div>

      <div className="id-member-details">
        <div className="id-details">
          <IonLabel className="id-name">Juan Dela Cruz</IonLabel>
          <div className="mn-flex gap-8 item-center">
            <IonLabel className="id-number">09-918274891-5</IonLabel>
            <IonChip className="id-status-tag ion-no-margin ion-no-padding">
              Member
            </IonChip>
          </div>
          <MNButton
            className="id-view-btn ion-no-margin ion-no-padding"
            fill="clear"
            color="primary"
            onClick={() => {
              // todo: create dialog to show card details
              showDialog({ dialogComponent: <MemberCardDialog /> });
            }}
          >
            View Card
          </MNButton>
        </div>
        <div className="id-address-logo">
          <TaguigLogo />
        </div>
      </div>
    </div>
  );
};

export default MemberKppIdCard;
