import { IonChip, IonLabel, IonIcon } from "@ionic/react";
import "./MemberCardDialog.scss";
import {
  CareTechLogo,
  //HeaderLogo,
  KppLogo,
  TaguigLogo,
} from "../../../../../assets";
import { closeOutline } from "ionicons/icons";
import { useMNDialogStore } from "components/MNDialog/store";
import QRCode from "react-qr-code";
import { useAuthStore } from "../../../../../stores/global/auth";
import { shallow } from "zustand/shallow";
import { KPP_MEMBER_TYPE_CONFIG } from "types/Global/constants";
import { formatToTitleCase } from "utils/lib/common";

const MemberCardDialog = () => {
  const { setIsOpen } = useMNDialogStore();
  const [authUser, userKppProfile] = useAuthStore(
    (store) => [
      store.authUser, 
      store.userKppProfile],
    shallow
  );

  return (
    <div className="kpp-member-digital-id">
      <div className="kpp-member-digital-id-cntr">
        <div className="id-member-digital-header">
          <IonIcon
            src={closeOutline}
            className="close-btn"
            onClick={() => setIsOpen(false)}
            size="large"
          />
        </div>
        <div className="digital-member-qr-cntr">
          <div className="digital-member-qr">
            <div className="digital-member-qr-content">
              <QRCode
                value={
                  "https://memberinquiry.philhealth.gov.ph/member/"
                  // (userKppProfile
                  //   ? userKppProfile?.beneficiary_id.toString()
                  //   : "") as string
                }
                className="summary-qr-code"
                size={256}
                style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                viewBox={`0 0 256 256`}
              />
            </div>
            <div className="digital-member-qr-footer">
              <KppLogo />
              <IonLabel>
                ID No. {userKppProfile?.beneficiary_id}
                {/* TODO: temp MVP display dash - carespan API to validate */}
                {/* {
                  (userKppProfile
                    ? userKppProfile?.beneficiary_id.toString()
                    : "") as string
                } */}
              </IonLabel>
            </div>
          </div>
        </div>

        <div className="id-member-digital-details">
          <div className="id-details">
            <IonLabel className="id-name">
              {`${formatToTitleCase(authUser?.profile.personal.firstName)} 
                ${formatToTitleCase(authUser?.profile.personal.lastName)}`}
            </IonLabel>
            <IonChip className="id-status-tag ion-no-margin ion-no-padding">
              {userKppProfile
                ? userKppProfile.membership_type &&
                  KPP_MEMBER_TYPE_CONFIG[userKppProfile.membership_type] &&
                  KPP_MEMBER_TYPE_CONFIG[userKppProfile.membership_type].name
                : "Non-Member"}
            </IonChip>
            <div className="id-member-details-cntr">
              <div className="mn-flex item-center column">
                <IonLabel className="id-number-label">
                  PhilHealth Number
                </IonLabel>
                <IonLabel className="id-number">
                  {userKppProfile && userKppProfile.philhealth_id
                    ? userKppProfile.philhealth_id
                    : "N/A"}
                </IonLabel>
              </div>
              <div className="mn-flex item-center column">
                <IonLabel className="id-number-label">
                  Konsulta Package Provider
                </IonLabel>
                <IonLabel className="id-provider">
                  {userKppProfile &&
                    userKppProfile.member_first_choice_provider_name
                      ? userKppProfile.member_first_choice_provider_name
                      : "N/A"}
                  {" "} - {" "}
                  {userKppProfile &&
                    userKppProfile.member_first_choice_provider_location_name
                      ? userKppProfile.member_first_choice_provider_location_name
                      : "N/A"}
                </IonLabel>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="id-member-digital-card-logos">
        {/* TODO: LOGO FOR LGU implement solutions */}
        <KppLogo />
        <CareTechLogo />
        <TaguigLogo width={42} />
        {/*<HeaderLogo className="id-mediflex-logo" />*/}
      </div>
    </div>
  );
};

export default MemberCardDialog;
