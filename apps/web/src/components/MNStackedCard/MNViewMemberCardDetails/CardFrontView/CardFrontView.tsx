import { IonImg, IonLabel } from "@ionic/react";
import find from "lodash/find";
import isEmpty from "lodash/isEmpty";
import "./CardFrontView.scss";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import philSysPng from "assets/genericPNG/philSys.png";
import philHealthLogo from "assets/genericPNG/phil-health-logo.png";
import { VerifiedIcon } from "assets/index";
import { MemberDataForm } from "pages/InApp/Home/EmployeeView/MemberCard/provider";
import { useAuthStore } from "stores/global/auth";
import { iMemberLinkedId } from "types/User/users";
import { VERIFY_IDS_CONFIG } from "types/Global/constants";
import { QRCode } from "react-qrcode-logo";
import ROUTES_URL from "routes/constants/routes";
import Logo from "assets/logo.svg";

const APP_URL = import.meta.env.VITE_APP_URL;

const CardFrontView = ({ data }: { data: MemberDataForm }) => {
  const { authUser } = useAuthStore();
  //const memberData = useMemberData();
  const isVerifiedIds = data.verifiedIds.length != 0;
  const isVerifiedPhic =
    isVerifiedIds &&
    !isEmpty(
      find(
        data.verifiedIds,
        (id: iMemberLinkedId) =>
          id.type === VERIFY_IDS_CONFIG.philHealthId.id && id.isVerified
      )
    );
  const isVerifiedNatId = false;

  return (
    <>
      <div className="mn-vmc-details-body">
        <div className="mn-vmc-qr-card">
          <QRCode
            value={`${APP_URL}${ROUTES_URL.member.certificate
              .replace(/^\//, "")
              .replace(":id", data.id)}`}
            logoImage={Logo}
            logoWidth={50}
            logoHeight={10}
            logoPadding={2}
          />
        </div>
        <IonLabel className="mn-vmc-details-title">Member Information</IonLabel>
        <div className="mn-flex wrap fields">
          <div className="col-6">
            <KeyValuePair keyText="Gender" value={data.gender} />
          </div>
          <div className="col-6">
            <KeyValuePair keyText="Date of Birth" value={data.dateOfBirth} />
          </div>
        </div>
        <div className="verification-cntr">
          {!isEmpty(data.eSign) && (
            <div className="e-signature-cntr">
              <IonImg className="e-sign-photo" src={data.eSign} />
              <div className="e-sign-label">E-signature of Member</div>
            </div>
          )}
          <div className="verify-images">
            {isVerifiedNatId && (
              <div className="verified-card">
                <IonImg className="verified-card-view-img" src={philSysPng} />
                <VerifiedIcon className="verified-icon" />
              </div>
            )}
            {isVerifiedPhic && (
              <div className="verified-card">
                <IonImg
                  className="verified-card-view-img"
                  src={philHealthLogo}
                />
                <VerifiedIcon className="verified-icon" />
              </div>
            )}
            {/* 
          <div className="verified-card">
            <IonImg className="verified-card-view-qr" src={QRCode} />
          </div> */}
          </div>
        </div>
      </div>
      <div className="mn-vmc-details-body">
        <div className="mn-flex wrap fields">
          <KeyValuePair
            keyText="Account Number"
            value={authUser?.accountDetails?.accountNumber?.toString() || "--"}
          />
        </div>

        <div className="mn-flex wrap fields">
          <div className="col-6">
            <KeyValuePair
              keyText="Coverage Start Date"
              value={authUser?.accountDetails?.coverageStartDate || "--"}
            />
          </div>
          <div className="col-6">
            <KeyValuePair
              keyText="Coverage End Date"
              value={authUser?.accountDetails?.coverageEndDate || "--"}
            />
          </div>
        </div>

        <div className="mn-flex wrap fields">
          <div className="col-6">
            <KeyValuePair
              keyText="Plan Type"
              value={authUser?.accountDetails?.planType || "--"}
            />
          </div>
          <div className="col-6">
            <KeyValuePair
              keyText="Maximum Coverage Limit"
              value={
                authUser?.accountDetails?.maximumCoverageLimit
                  ? `₱ ${authUser?.accountDetails?.maximumCoverageLimit}`
                  : "--"
              }
            />
          </div>
        </div>

        <div className="mn-flex wrap fields">
          <div className="col-6">
            <KeyValuePair
              keyText="Account Type"
              value={authUser?.accountDetails?.accountType || "--"}
            />
          </div>
          <div className="col-6">
            <KeyValuePair
              keyText="Hire Date"
              value={authUser?.employmentInformation?.dateHired || "--"}
            />
          </div>
        </div>
        <div className="mn-flex wrap fields">
          <div className="col-6">
            <KeyValuePair
              keyText="Organization Name"
              value={authUser?.employmentInformation.account.name || "--"}
            />
          </div>
        </div>
        <div className="mn-flex wrap fields">
          <div className="col-6">
            <IonLabel className="dependents-label">Dependents</IonLabel>
            {!isEmpty(authUser?.accountDetails?.dependents) ? (
              <>
                {authUser?.accountDetails?.dependents.map((dependent) => (
                  <KeyValuePair
                    keyText=""
                    value={`${dependent.firstName} ${dependent.lastName}`}
                  />
                ))}
              </>
            ) : (
              <div>--</div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default CardFrontView;
