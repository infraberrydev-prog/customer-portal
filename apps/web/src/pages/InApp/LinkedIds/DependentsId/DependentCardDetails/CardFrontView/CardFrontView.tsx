import "./CardFrontView.scss";
import { IonImg, IonLabel } from "@ionic/react";
import { QRCodeSVG } from "qrcode.react";
import { formatToTitleCase } from "utils/lib/common";
import { isPlanCancelled } from "utils/lib/planUtils";
import { MemberDataForm } from "pages/InApp/Home/EmployeeView/MemberCard/provider";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import Logo from "assets/logo.svg";
import isEmpty from "lodash/isEmpty";
import ROUTES_URL from "routes/constants/routes";
import { IS_DEMO } from "types/Global/constants";

const APP_URL = import.meta.env.VITE_APP_URL;

const CardFrontView = ({ data }: { data: MemberDataForm }) => {
  return (
    <>
      <div className="mn-vmc-details-body">
        <div className="mn-vmc-qr-card">
          {/* currently Jun 25, 2025 import {QRCode} from "react-qrcode-logo" is not working changed it to QRCodeSVG */}
          {data.id && (
            <QRCodeSVG
              value={`${APP_URL}${ROUTES_URL.member.certificate
                .replace(/^\//, "")
                .replace(":id", data.id)}`} //todo: to check if cardNumber or externalId
              imageSettings={{
                src: Logo,
                height: 10,
                width: 50,
                excavate: true,
              }}
              size={200}
            />
          )}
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
          {!isEmpty(data?.eSign) && data.idCardType !== "OONA" && (
            <div className="e-signature-cntr">
              <IonImg className="e-sign-photo" src={data?.eSign} />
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
            keyText={
              data.idCardType === "OONA" || IS_DEMO
                ? "Policy Number"
                : "Account Number"
            }
            value={
              data.idCardType === "OONA" || IS_DEMO
                ? data?.policyNumber?.toString() || "-"
                : data?.accountNumber?.toString() || "-"
            }
          />
        </div>

        <div className="mn-flex fields">
          <div className="col-6">
            <KeyValuePair
              keyText="Coverage Start Date"
              value={data?.coverageStartDate || "-"}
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
                  ? data?.statusMovementDate || "-"
                  : data?.coverageEndDate || "-"
              }
            />
          </div>
        </div>

        <div className="mn-flex fields">
          <div className={data.idCardType === "OONA" ? "col-12" : "col-6"}>
            <KeyValuePair
              keyText={data.idCardType === "OONA" ? "Plan" : "Plan Type"}
              value={data?.plan?.description || "-"}
            />
          </div>
          {data.idCardType !== "OONA" && (
            <div className="col-6">
              <KeyValuePair
                keyText="Maximum Coverage Limit"
                value={
                  data?.maximumCoverageLimit
                    ? `${data?.maximumCoverageLimit}`
                    : "-"
                }
              />
            </div>
          )}
        </div>

        {data.idCardType === "OONA" && (
          <div className="mn-flex fields">
            <div className={data.idCardType === "OONA" ? "col-12" : "col-6"}>
              <KeyValuePair keyText="Add-On" value={data?.plan?.addOn || "-"} />
            </div>
          </div>
        )}

        <div className="mn-flex fields">
          <div className="col-6">
            <KeyValuePair
              keyText="Account Type"
              value={data?.accountType || "-"}
            />
          </div>
          {data.idCardType !== "OONA" ? (
            <div className="col-6">
              <KeyValuePair
                keyText="Relationship"
                value={data?.relationship || "-"}
              />
            </div>
          ) : (
            <div className="col-6">
              <KeyValuePair
                keyText="Maximum Coverage Limit"
                value={
                  data?.maximumCoverageLimit
                    ? `${data?.maximumCoverageLimit}`
                    : "-"
                }
              />
            </div>
          )}
        </div>
        {data.idCardType === "OONA" && (
          <div className="mn-flex fields">
            <div className="col-6 no-ellipsis">
              <KeyValuePair
                keyText="Principal Account"
                className="principal-name"
                value={formatToTitleCase(data?.principalName) || "-"}
              />
            </div>
            <div className="col-6">
              <KeyValuePair
                keyText="Relationship"
                value={data?.relationship || "-"}
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CardFrontView;
