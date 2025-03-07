import QRCode from "react-qr-code";
import { KeyValuePair } from "../../../KeyValuePair/KeyValuePair";
import "./MemberQRDetails.scss";
import { useAuthStore } from "../../../../../../stores/global/auth";
import { shallow } from "zustand/shallow";
import dayjs from "dayjs";
import { GENDER_MAP } from "../../../../../../types/Global/constants";
import { useBreakpoint } from "utils/global";

const MemberQRDetails = () => {
  const breakpoint = useBreakpoint();
  const [authUser, userKppProfile] = useAuthStore(
    (store) => [store.authUser, store.userKppProfile],
    shallow
  );
  return (
    <div className={`member-qr-details ${breakpoint}`}>
      {/* TODO: update this placeholder once QR implem okay */}
      <div className="qr-code-cntr">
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
        <div className="mn-flex gap-8">
          <KeyValuePair
            className="qr-details-item"
            keyText="Konsulta ID Number"
            value={"-"}
            // TODO: as MVP temp - display dash
            // value={
            //   (userKppProfile
            //     ? userKppProfile?.beneficiary_id.toString()
            //     : "") as string
            // }
          />
          <KeyValuePair
            className="qr-details-item provider"
            keyText="Konsulta Package Provider"
            value={"-"}
            // TODO: as MVP temp - display dash
            // (userKppProfile
            //   ? userKppProfile?.member_first_choice_provider_name
            //   : "") as string
          />
        </div>
        <div className="mn-flex gap-8">
          <KeyValuePair
            className="qr-details-item"
            keyText="PhilHealth Number"
            value={
              (userKppProfile ? userKppProfile?.philhealth_id : "") as string
            }
          />
          <KeyValuePair
            className="qr-details-item half"
            keyText="Date of Birth"
            value={
              (authUser
                ? dayjs(authUser?.profile.personal.dateOfBirth).format(
                    "MM-DD-YYYY"
                  )
                : "") as string
            }
          />
          <KeyValuePair
            className="qr-details-item half"
            keyText="Gender"
            value={
              (authUser
                ? GENDER_MAP[authUser?.profile.personal?.gender?.code]
                : "") as string
            }
          />
        </div>
      </div>
    </div>
  );
};

export default MemberQRDetails;
