import { IonChip, IonLabel } from "@ionic/react";
import "./MemberKppIdCard.scss";
import { MNButton } from "../../../../../components/MNButton/MNButton";
import {
  CareTechLogo,
  //HeaderLogo,
  KppLogo,
  TaguigLogo,
} from "../../../../../assets";
import { useMNDialogStore } from "components/MNDialog/store";
import MemberCardDialog from "../MemberCardDialog/MemberCardDialog";
import { useAuthStore } from "../../../../../stores/global/auth";
import { shallow } from "zustand/shallow";
import { KPP_MEMBER_TYPE_CONFIG } from "types/Global/constants";
import { useBreakpoint } from "../../../../../utils/global";

const MemberKppIdCard = () => {
  const { showDialog } = useMNDialogStore();
  const [authUser, userKppProfile] = useAuthStore(
    (store) => [store.authUser, store.userKppProfile],
    shallow
  );
  const breakpoint = useBreakpoint();
  const userName =
    authUser && authUser.profile.personal
      ? `${authUser?.profile.personal.firstName} ${authUser?.profile.personal.lastName}`
      : "-";

  // console.log("user kpp profile card: ", userKppProfile);

  return (
    <div className={`kpp-member-id ${breakpoint}`}>
      <div className="id-card-logos">
        <KppLogo />
        {/*<HeaderLogo className="id-mediflex-logo" />*/}
        <CareTechLogo />
      </div>

      <div className="id-member-details">
        <div className="id-details">
          <IonLabel className="id-name mn-ellipsis">{userName}</IonLabel>
          <div className="mn-flex gap-8">
            <IonLabel className="id-number">
              {userKppProfile ? userKppProfile.philhealth_id : "N/A"}
            </IonLabel>
            <IonChip className="id-status-tag ion-no-margin ion-no-padding">
              {userKppProfile
                ? userKppProfile.membership_type &&
                  KPP_MEMBER_TYPE_CONFIG[userKppProfile.membership_type] &&
                  KPP_MEMBER_TYPE_CONFIG[userKppProfile.membership_type].name
                : "Non-Member"}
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
          {/* TODO: Implement MAPPING OF LGU LOGO BASED FROM USER ADDRESS PROVINCE / CITY */}
          <TaguigLogo />
        </div>
      </div>
    </div>
  );
};

export default MemberKppIdCard;
