import "./CardFrontView.scss";
import { useState } from "react";
import { IonIcon, IonImg, IonLabel } from "@ionic/react";
import { eyeOffOutline, eyeOutline } from "ionicons/icons";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import { MemberDataForm } from "pages/InApp/Home/EmployeeView/MemberCard/provider";
import { QRCodeSVG } from "qrcode.react";
import { useAuthStore } from "stores/global/auth";
import { useMemberAccountDetailsStore } from "pages/InApp/Home/EmployeeView/store";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
import {
  formatCardNumber,
  formatToTitleCase,
  maskNumber,
} from "utils/lib/common";
import { isPlanCancelled } from "utils/lib/planUtils";
import isEmpty from "lodash/isEmpty";
import ROUTES_URL from "routes/constants/routes";
import Logo from "assets/logo.svg";
import PersonalInfo from "./PersonalInfo";

const APP_URL = import.meta.env.VITE_APP_URL;

const CardFrontView = ({ data }: { data: MemberDataForm }) => {
  const { authUser } = useAuthStore();
  const { memberAccountDetails } = useMemberAccountDetailsStore();
  const { isOona } = useSubdomainStore();
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  if (data.idCardType === "mediflex") {
    return (
      <div className="mn-vmc-card-front non-payor">
        <div className="mn-flex row">
          <div className="mn-vmc-details-body non-payor">
            <div className="mn-vmc-qr-card">
              <QRCodeSVG
                value={`${APP_URL}${ROUTES_URL.member.certificate
                  .replace(/^\//, "")
                  .replace(":id", data.id)}`}
                imageSettings={{
                  src: Logo,
                  height: 10,
                  width: 50,
                  excavate: true,
                }}
                size={90}
              ></QRCodeSVG>
            </div>
          </div>
          <div className="mn-vmc-card-info">
            <div className="mn-vmc-personal-card-info">
              <IonLabel className="mn-vmc-member-name non-payor">
                {formatToTitleCase(data.nameOnCard)}
              </IonLabel>

              <IonLabel className="mn-vmc-member-id">
                <span>
                  {isVisible
                    ? formatCardNumber(data.cardNumber || "")
                    : maskNumber(data.cardNumber || "")}
                </span>

                <IonIcon
                  className="mn-vmc-member-eye-icon"
                  onClick={toggleVisibility}
                  icon={isVisible ? eyeOutline : eyeOffOutline}
                />
              </IonLabel>
              <IonLabel className="mn-vmc-member-id-label">
                Card Number
              </IonLabel>
            </div>
          </div>
        </div>
        <div className="mn-vmc-details-body">
          <PersonalInfo />
        </div>
      </div>
    );
  } else {
    return (
      <div className="mn-vmc-card-front">
        <div className="mn-vmc-card-info">
          <div className="mn-vmc-personal-card-info">
            <IonLabel className="mn-vmc-member-name">
              {formatToTitleCase(data.nameOnCard)}
            </IonLabel>

            <IonLabel className="mn-vmc-member-id">
              <span>
                {isVisible
                  ? formatCardNumber(data.cardNumber || "")
                  : maskNumber(data.cardNumber || "")}
              </span>

              <IonIcon
                className="mn-vmc-member-eye-icon"
                onClick={toggleVisibility}
                icon={isVisible ? eyeOutline : eyeOffOutline}
              />
            </IonLabel>
            <IonLabel className="mn-vmc-member-id-label">Card Number</IonLabel>
          </div>
        </div>
        <div className="mn-vmc-details-body">
          <div className="mn-vmc-qr-card">
            <QRCodeSVG
              value={`${APP_URL}${ROUTES_URL.member.certificate
                .replace(/^\//, "")
                .replace(":id", data.id)}`}
              imageSettings={{
                src: Logo,
                height: 10,
                width: 50,
                excavate: true,
              }}
              size={200}
            ></QRCodeSVG>
          </div>
          {data.idCardType === "mediflex" ? (
            <PersonalInfo />
          ) : (
            <>
              <IonLabel className="mn-vmc-details-title">
                Member Information
              </IonLabel>
              <div className="mn-flex fields">
                <div className="col-6">
                  <KeyValuePair keyText="Gender" value={data?.gender || "--"} />
                </div>
                <div className="col-6">
                  <KeyValuePair
                    keyText="Date of Birth"
                    value={data?.dateOfBirth.toUpperCase() || "--"}
                  />
                </div>
              </div>
              <div className="verification-cntr">
                {!isEmpty(memberAccountDetails?.signature) && !isOona && (
                  <div className="e-signature-cntr">
                    <IonImg
                      className="e-sign-photo"
                      src={memberAccountDetails?.signature}
                    />
                    <div className="e-sign-label">E-signature of Member</div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
        <div className="mn-vmc-details-body">
          <IonLabel className="mn-vmc-details-title">
            Benefits Information
          </IonLabel>
          {data.payorType === "OONA" ? (
            <>
              <div className="mn-flex wrap fields">
                <KeyValuePair
                  keyText={"Policy Number"}
                  value={data?.policyNumber?.toString() || "-"}
                />
              </div>
              <div className="mn-flex fields">
                <div className="col-6">
                  <KeyValuePair
                    keyText="Coverage Start Date"
                    value={data?.coverageStartDate?.toUpperCase() || "-"}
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
                        ? data?.statusMovementDate?.toUpperCase() || "-"
                        : data?.coverageEndDate?.toUpperCase() || "-"
                    }
                  />
                </div>
              </div>
              <div className="mn-flex wrap fields">
                <KeyValuePair
                  keyText={"Plan"}
                  value={data?.plan?.description || "-"}
                />
              </div>
              <div className="mn-flex wrap fields">
                <KeyValuePair
                  keyText={"Add-On"}
                  value={data?.plan?.addOn || "-"}
                />
              </div>
              <div className="mn-flex fields">
                <div className="col-6">
                  <KeyValuePair
                    keyText="Account Type"
                    value={
                      data?.accountType === "Primary"
                        ? "Principal"
                        : data?.accountType ?? "-"
                    }
                  />
                </div>
                <div className="col-6">
                  <KeyValuePair
                    keyText="Maximum Coverage Limit"
                    value={data?.maximumCoverageLimit ?? "-"}
                  />
                </div>
              </div>
              <div className="mn-flex fields">
                {data && data.accountType === "Dependent" ? (
                  <>
                    <div className={"col-6"}>
                      <KeyValuePair
                        keyText="Principal Account"
                        className="no-ellipsis"
                        value={formatToTitleCase(data?.principalName) || "-"}
                      />
                    </div>
                    <div className="col-6">
                      <KeyValuePair
                        keyText="Relationship"
                        className="no-ellipsis"
                        value={data?.relationship || "-"}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="col-12">
                      <IonLabel className="dependents-label">
                        Dependents
                      </IonLabel>
                      {!isEmpty(data?.dependents) ? (
                        <>
                          {data?.dependents?.map((name, index) => (
                            <KeyValuePair
                              keyText=""
                              value={formatToTitleCase(name) || "-"}
                              key={index}
                            />
                          ))}
                        </>
                      ) : (
                        <div>-</div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </>
          ) : (
            <>
              <div className="mn-flex wrap fields">
                <KeyValuePair
                  keyText={"Account Number"}
                  value={data?.accountNumber?.toString() || "-"}
                />
              </div>
              <div className="mn-flex fields">
                <div className="col-6">
                  <KeyValuePair
                    keyText="Coverage Start Date"
                    value={data?.coverageStartDate?.toUpperCase() || "-"}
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
                        ? data?.statusMovementDate?.toUpperCase() || "-"
                        : data?.coverageEndDate?.toUpperCase() || "-"
                    }
                  />
                </div>
              </div>
              <div className="mn-flex fields">
                <div className="col-6">
                  <KeyValuePair
                    keyText={"Plan Type"}
                    value={data?.plan?.description || "-"}
                  />
                </div>
                <div className="col-6">
                  <KeyValuePair
                    keyText="Maximum Coverage Limit"
                    value={
                      data?.maximumCoverageLimit
                        ? `${data?.maximumCoverageLimit?.toString() ?? ""}`
                        : "-"
                    }
                  />
                </div>
              </div>
              <div className="mn-flex fields">
                <div className="col-6">
                  <KeyValuePair
                    keyText="Account Type"
                    value={
                      data?.accountType === "Primary"
                        ? "Principal"
                        : data?.accountType ?? "-"
                    }
                  />
                </div>

                <div className="col-6">
                  <KeyValuePair
                    keyText="Organization Name"
                    className="no-ellipsis"
                    value={authUser?.account.name || "--"}
                  />
                </div>
              </div>
              <div className="mn-flex fields">
                {data && data.accountType === "Dependent" ? (
                  <>
                    <div className={"col-6"}>
                      <KeyValuePair
                        keyText="Principal Account"
                        className="no-ellipsis"
                        value={data?.principalName || "-"}
                      />
                    </div>
                    <div className={"col-6"}>
                      <KeyValuePair
                        keyText="Relationship"
                        className="no-ellipsis"
                        value={data?.relationship || "-"}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="col-12">
                      <IonLabel className="dependents-label">
                        Dependents
                      </IonLabel>
                      {!isEmpty(data?.dependents) ? (
                        <>
                          {data?.dependents?.map((name, index) => (
                            <KeyValuePair
                              keyText=""
                              value={formatToTitleCase(name) || "--"}
                              key={index}
                            />
                          ))}
                        </>
                      ) : (
                        <div>-</div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    );
  }
};

export default CardFrontView;
