import QRCode from "react-qr-code";
import { KeyValuePair } from "../../../KeyValuePair/KeyValuePair";
import "./MemberQRDetails.scss";
import { useAuthStore } from "../../../../../../stores/global/auth";
import { shallow } from "zustand/shallow";
import dayjs from "dayjs";
import { useBreakpoint } from "utils/global";
import { IonLabel } from "@ionic/react";

const MemberQRDetails = () => {
  const breakpoint = useBreakpoint();
  const [authUser, userKppProfile] = useAuthStore(
    (store) => [store.authUser, store.userKppProfile],
    shallow
  );
  console.log("user kpp profile: ", userKppProfile);
  return (
    <div className={`member-qr-details ${breakpoint}`}>
      <div className="member-qr-details-header"> Member Information </div>
      <div className="member-qr-details-content">
        <div className="qr-code-cntr">
          {" "}
          {/* TODO: update this placeholder once QR implem okay */}
          <QRCode
            value={
              "https://memberinquiry.philhealth.gov.ph/member/"
              // (userKppProfile
              //   ? userKppProfile?.beneficiary_id.toString()
              //   : "") as string
            }
            className="summary-qr-code"
            size={100}
            style={{ height: "auto", maxWidth: "100%" }}
            viewBox={`0 0 100 100`}
          />
        </div>
        <div className="qr-details-items">
          <div className="mn-flex">
            <KeyValuePair
              className="qr-details-item  number"
              keyText="PhilHealth Number"
              value={
                (userKppProfile ? userKppProfile?.philhealth_id : "") as string
              }
            />
            <KeyValuePair
              className="qr-details-item provider"
              keyText="Konsulta Package Provider"
              value={
                (userKppProfile ?
                  `${userKppProfile.member_first_choice_provider_name} - ${userKppProfile.member_first_choice_provider_location_name}`
                  : "") as string
              }
              // TODO: as MVP temp - display dash
              // (userKppProfile
              //   ? userKppProfile?.member_first_choice_provider_name
              //   : "") as string
            />
            <KeyValuePair
              className="qr-details-item half"
              keyText="Date of Registration"
              value={
                (authUser
                  ? dayjs(userKppProfile?.lastDateUpdated).format(
                      "MM-DD-YYYY"
                    )
                  : "") as string
              }
            />
          </div>
          <div className="kpp-details-contents">
            <IonLabel className="kpp-member-details-note">
              Note: To update your Konsulta information, log in to{" "}
              <span
                className="kpp-member-details-redirect"
                onClick={() => {
                  window.open(
                    "https://memberinquiry.philhealth.gov.ph/member/",
                    "newTab"
                  );
                }}
              >
                PhilHealth member portal
              </span>
              .
            </IonLabel>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberQRDetails;
