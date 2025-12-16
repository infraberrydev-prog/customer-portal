import "./PayorCardView.scss";
import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { IonIcon, IonLabel } from "@ionic/react";
import { eyeOffOutline, eyeOutline, personCircleOutline } from "ionicons/icons";
import { MediflexWatermark, MedilinkSmallLogo } from "assets/index";
import { isEmpty } from "lodash";
import { isPlanCancelled } from "utils/lib/planUtils";
import { PayorCard } from "pages/InApp/Home/EmployeeView/provider";
import { formatCardNumber, formatToTitleCase, maskNumber } from "utils/lib/common";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import { DEFAULT_DATE_FORMAT } from "utils/lib/validations";
import { IS_DEMO, APP_URL } from "types/Global/constants";
import ROUTES_URL from "routes/constants/routes";
import dayjs from "dayjs";
import Logo from "assets/logo.svg";
import { useBreakpoint } from "utils/global";

const PayorCardView = ({
  card,
}:{
  card: PayorCard,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const breakpoint = useBreakpoint();
  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };
  
  const frontView = (
    <>
      <div className={`mn-vcd-card-front ${breakpoint}`}>
        <div className="mn-vcd-card-info">
          <div className="mn-vcd-personal-card-info">
            <div className="mn-vcd-header">
              <div className="mn-vcd-card-info-content">
                <div className="photo-cntr">
                  <IonIcon
                    icon={personCircleOutline}
                    className="mn-vcd-img-photo default"
                  />
                  <MediflexWatermark className="mn-vcd-watermark" />
                </div>
              </div>
            </div>
            <IonLabel className="mn-vcd-member-name">
              {formatToTitleCase(card.nameOnCard)}
            </IonLabel>
            <IonLabel className="mn-vcd-member-id">
              <span>
                {isVisible
                  ? formatCardNumber(card.cardNumber || "")
                  : maskNumber(card.cardNumber || "")}
              </span>
              <IonIcon
                className="mn-vcd-member-eye-icon"
                onClick={toggleVisibility}
                icon={isVisible ? eyeOutline : eyeOffOutline}
              />
            </IonLabel>
            <IonLabel className="mn-vcd-member-id-label">Card Number</IonLabel>
          </div>
        </div>
        <div className="mn-vcd-body-header">
          <div className="mn-vcd-qr-card">
            <QRCodeSVG
              value={`${APP_URL}${ROUTES_URL.member.certificate
                .replace(/^\//, "")
                .replace(":id", card.id)}`}
              imageSettings={{
                src: Logo,
                height: 10,
                width: 50,
                excavate: true,
              }}
              size={200}
            ></QRCodeSVG>
          </div>
          <IonLabel className="mn-vcd-title">
            Member Information
          </IonLabel>
          <div className="mn-flex fields">
            <div className="col-6">
              <KeyValuePair keyText="Gender" value={card.gender || "--"} />
            </div>
            <div className="col-6">
              <KeyValuePair
                keyText="Date of Birth"
                value={card.dateOfBirth.toUpperCase() || "--"}
              />
            </div>
          </div>
        </div>
        <div className="mn-vcd-body">
          <IonLabel className="mn-vcd-title">
            Benefits Information
          </IonLabel>
          {card.idCardType.toLowerCase() === "oona" || IS_DEMO ? (
            <>
              <div className="mn-flex wrap fields">
                <KeyValuePair
                  keyText={"Policy Number"}
                  value={card.policyNumber?.toString() || "-"}
                />
              </div>
              <div className="mn-flex fields">
                <div className="col-6">
                  <KeyValuePair
                    keyText="Coverage Start Date"
                    value={card.coverageStartDate?.toUpperCase() || "-"}
                  />
                </div>
                <div className="col-6">
                  <KeyValuePair
                    keyText={
                      isPlanCancelled(card.status)
                        ? "Cancellation Date"
                        : "Coverage End Date"
                    }
                    value={
                      isPlanCancelled(card.status)
                        ? card.statusMovementDate?.toUpperCase() || "-"
                        : card.coverageEndDate?.toUpperCase() || "-"
                    }
                  />
                </div>
              </div>
              <div className="mn-flex wrap fields">
                <KeyValuePair
                  keyText={"Plan"}
                  value={card.plan?.description || "-"}
                />
              </div>
              <div className="mn-flex wrap fields">
                <KeyValuePair
                  keyText={"Add-On"}
                  value={card.plan?.addOn || "-"}
                />
              </div>
              <div className="mn-flex fields">
                <div className="col-6">
                  <KeyValuePair
                    keyText="Account Type"
                    value={
                      card.accountType === "Primary"
                        ? "Principal"
                        : card.accountType ?? "-"
                    }
                  />
                </div>
                <div className={`col-6 ${breakpoint} max-coverage-limit`}>
                  <KeyValuePair
                    keyText="Maximum Coverage Limit"
                    value={card.maximumCoverageLimit ?? "-"}
                  />
                </div>
              </div>
              <div className="mn-flex fields">
                {card.accountType === "Dependent" ? (
                  <>
                    <div className={"col-6"}>
                      <KeyValuePair
                        keyText="Principal Account"
                        className="no-ellipsis"
                        value={formatToTitleCase(card.principalName) || "-"}
                      />
                    </div>
                    <div className="col-6">
                      <KeyValuePair
                        keyText="Relationship"
                        className="no-ellipsis"
                        value={card.relationship || "-"}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="col-12">
                      <IonLabel className="dependents-label">
                        Dependents
                      </IonLabel>
                      {!isEmpty(card.dependents) ? (
                        <>
                          {card.dependents?.map((name, index) => (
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
                  value={card.accountNumber?.toString() || "-"}
                />
              </div>
              <div className="mn-flex fields">
                <div className="col-6">
                  <KeyValuePair
                    keyText="Coverage Start Date"
                    value={card.coverageStartDate?.toUpperCase() || "-"}
                  />
                </div>
                <div className="col-6">
                  <KeyValuePair
                    keyText={
                      isPlanCancelled(card.status)
                        ? "Cancellation Date"
                        : "Coverage End Date"
                    }
                    value={
                      isPlanCancelled(card.status)
                        ? card.statusMovementDate?.toUpperCase() || "-"
                        : card.coverageEndDate?.toUpperCase() || "-"
                    }
                  />
                </div>
              </div>
              <div className="mn-flex fields">
                <div className="col-6">
                  <KeyValuePair
                    keyText={"Plan Type"}
                    value={card.plan?.description || "-"}
                  />
                </div>
                <div className="col-6">
                  <KeyValuePair
                    keyText="Maximum Coverage Limit"
                    value={
                      card.maximumCoverageLimit
                        ? `${card.maximumCoverageLimit?.toString() ?? ""}`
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
                      card.accountType === "Primary"
                        ? "Principal"
                        : card.accountType ?? "-"
                    }
                  />
                </div>

                <div className="col-6">
                  <KeyValuePair
                    keyText="Organization Name"
                    className="no-ellipsis"
                    value={
                      card.accountType === "Principal" 
                        ? card.nameOnCard
                        : card.principalName
                      || "-"
                    }
                  />
                </div>
              </div>
              <div className="mn-flex fields">
                {card.accountType === "Dependent" ? (
                  <>
                    <div className={"col-6"}>
                      <KeyValuePair
                        keyText="Principal Account"
                        className="no-ellipsis"
                        value={card.principalName || "-"}
                      />
                    </div>
                    <div className={"col-6"}>
                      <KeyValuePair
                        keyText="Relationship"
                        className="no-ellipsis"
                        value={card.relationship || "-"}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="col-12">
                      <IonLabel className="dependents-label">
                        Dependents
                      </IonLabel>
                      {!isEmpty(card.dependents) ? (
                        <>
                          {card.dependents?.map((name, index) => (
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
    </>
  );

  return (
    <div className={`mn-main-vcd-details-cntr payor ${breakpoint}`}>
      <div className={`mn-vcd-bg-pattern`} />
      {frontView}
      <div className="mn-vcd-footer">
        <MedilinkSmallLogo className="verified-icon" />
        <IonLabel className="mn-vcd-member-id-label">
          <span className="mn-vcd-label">Date Issued</span>
          {dayjs(card.dateCreated).isValid()
            ? dayjs(card.dateCreated).format(DEFAULT_DATE_FORMAT)
            : "-"}
        </IonLabel>
      </div>
    </div>
  );
};

export default PayorCardView;