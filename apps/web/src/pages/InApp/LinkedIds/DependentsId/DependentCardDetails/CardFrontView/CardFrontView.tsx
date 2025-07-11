import { IonImg, IonLabel } from "@ionic/react";
import isEmpty from "lodash/isEmpty";
import "./CardFrontView.scss";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import { iMemberAccountDetailsResponse } from "../../../../../../services/memberManagement";
// import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
// import { QRCode } from "react-qrcode-logo";
import ROUTES_URL from "routes/constants/routes";
import Logo from "assets/logo.svg";
import { QRCodeSVG } from "qrcode.react";
import { formatToTitleCase } from "utils/lib/common";
import { isPlanCancelled } from "utils/lib/planUtils";

const APP_URL = import.meta.env.VITE_APP_URL;

const CardFrontView = ({
  data,
}: // externalId,
{
  data: iMemberAccountDetailsResponse;
  externalId: string;
}) => {
  // const { isOona } = useSubdomainStore();
  return (
    <>
      <div className="mn-vmc-details-body">
        <div className="mn-vmc-qr-card">
          {/* <QRCode
            value={`${APP_URL}${ROUTES_URL.member.certificate
              .replace(/^\//, "")
              .replace(":id", externalId)}`}
            logoImage={Logo}
            logoWidth={50}
            logoHeight={10}
            logoPadding={2}
          /> */}
          {/* currently Jun 25, 2025 import {QRCode} from "react-qrcode-logo" is not working changed it to QRCodeSVG */}
          <QRCodeSVG
            value={`${APP_URL}${ROUTES_URL.member.certificate
              .replace(/^\//, "")
              .replace(":id", data.cardNumber)}`} //todo: to check if cardNumber or externalId
            imageSettings={{ src: Logo, height: 10, width: 50, excavate: true }}
            size={200}
          ></QRCodeSVG>
        </div>
        <IonLabel className="mn-vmc-details-title">Member Information</IonLabel>
        <div className="mn-flex fields">
          <div className="col-6">
            <KeyValuePair keyText="Gender" value={data?.gender || "--"} />
          </div>
          <div className="col-6">
            <KeyValuePair
              keyText="Date of Birth"
              value={data?.dateOfBirth || "--"}
            />
          </div>
        </div>
        <div className="verification-cntr">
          {!isEmpty(data?.signature) && data.type !== "OONA" && (
            <div className="e-signature-cntr">
              <IonImg className="e-sign-photo" src={data?.signature} />
              <div className="e-sign-label">E-signature of Member</div>
            </div>
          )}
        </div>
      </div>
      <div className="mn-vmc-details-body">
        <IonLabel className="mn-vmc-details-title">
          Benefits Information
        </IonLabel>
        <div className="mn-flex fields">
          <KeyValuePair
            keyText={data.type === "OONA" ? "Policy Number" : "Account Number"}
            value={
              data.type === "OONA"
                ? data?.policyNumber?.toString() || "--"
                : data?.accountNumber?.toString() || "--"
            }
          />
        </div>

        <div className="mn-flex fields">
          <div className="col-6">
            <KeyValuePair
              keyText="Coverage Start Date"
              value={data?.coverageStartDate || "--"}
            />
          </div>
          <div className="col-6">
            <KeyValuePair
              keyText={
                isPlanCancelled(data?.status)
                  ? "Cancellation Date"
                  : "Coverage End Date"
              }
              value={
                isPlanCancelled(data?.status)
                  ? data?.statusMovementDate || "--"
                  : data?.coverageEndDate || "--"
              }
            />
          </div>
        </div>

        <div className="mn-flex fields">
          <div className={data.type === "OONA" ? "col-12" : "col-6"}>
            <KeyValuePair
              keyText={data.type === "OONA" ? "Plan" : "Plan Type"}
              value={data?.plan?.description || "-"}
            />
          </div>
          {data.type !== "OONA" && (
            <div className="col-6">
              <KeyValuePair
                keyText="Maximum Coverage Limit"
                value={
                  data?.maxCoverageLimit ? `${data?.maxCoverageLimit}` : "--"
                }
              />
            </div>
          )}
        </div>

        {data.type === "OONA" && (
          <div className="mn-flex fields">
            <div className={data.type === "OONA" ? "col-12" : "col-6"}>
              <KeyValuePair
                keyText="Add-On"
                value={formatToTitleCase(data?.plan?.addOn) || "-"}
              />
            </div>
          </div>
        )}

        <div className="mn-flex fields">
          <div className="col-6">
            <KeyValuePair
              keyText="Account Type"
              value={data?.accountType || "--"}
            />
          </div>
          {data.type !== "OONA" ? (
            <div className="col-6">
              <KeyValuePair
                keyText="Relationship"
                value={data?.relationship || "--"}
              />
            </div>
          ) : (
            <div className="col-6">
              <KeyValuePair
                keyText="Maximum Coverage Limit"
                value={
                  data?.maxCoverageLimit ? `${data?.maxCoverageLimit}` : "--"
                }
              />
            </div>
          )}
        </div>
        {data.type === "OONA" && (
          <div className="mn-flex fields">
            <div className="col-6 no-ellipsis">
              <KeyValuePair
                keyText="Principal Account"
                className="principal-name"
                value={formatToTitleCase(data?.principalName) || "--"}
              />
            </div>
            <div className="col-6">
              <KeyValuePair
                keyText="Relationship"
                value={data?.relationship || "--"}
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CardFrontView;
