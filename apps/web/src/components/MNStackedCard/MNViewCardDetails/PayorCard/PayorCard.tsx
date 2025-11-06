import "./PayorCard.scss";
import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { IonIcon, IonImg, IonLabel } from "@ionic/react";
import { eyeOffOutline, eyeOutline, personCircleOutline } from "ionicons/icons";
import { MediflexWatermark, MedilinkSmallLogo } from "assets/index";
import { isEmpty } from "lodash";
import { isPlanCancelled } from "utils/lib/planUtils";
import { payorCard } from "pages/InApp/Home/EmployeeView/provider";
import { formatCardNumber, formatToTitleCase, maskNumber } from "utils/lib/common";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import { DEFAULT_DATE_FORMAT } from "utils/lib/validations";
import { IS_DEMO } from "types/Global/constants";
import ROUTES_URL from "routes/constants/routes";
import dayjs from "dayjs";
import Logo from "assets/logo.svg";

const APP_URL = import.meta.env.VITE_APP_URL;

const PayorCard = ({
  card,
}:{
  card: payorCard,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };
  
  const frontView = (
    <>
      <div className="mn-vmc-card-front">
        <div className="mn-vmc-card-info">
          <div className="mn-vmc-personal-card-info">
            <div className="mn-vmc-details-header">
              <IonImg
                className="mn-vmc-img-company"
                src={card.cardAsset.logo}
              />
              <div className="mn-vmc-card-info-content">
                <div className="photo-cntr">
                  <IonIcon
                    icon={personCircleOutline}
                    className="mn-vmc-img-photo"
                    style={{ color: "#DCDEE2" }}
                  />
                  <MediflexWatermark className="mn-vmc-watermark" />
                </div>
              </div>
            </div>
            <IonLabel className="mn-vmc-member-name">
              {formatToTitleCase(card.nameOnCard)}
            </IonLabel>
            <IonLabel className="mn-vmc-member-id">
              <span>
                {isVisible
                  ? formatCardNumber(card.cardNumber || "")
                  : maskNumber(card.cardNumber || "")}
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
          <IonLabel className="mn-vmc-details-title">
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
        <div className="mn-vmc-details-body">
          <IonLabel className="mn-vmc-details-title">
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
                <div className="col-6">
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
    <div className="mn-main-vmc-details-cntr">
      <div className={`mn-vmc-bg-pattern`} />
      {frontView}
      <div className="mn-vmc-details-footer">
        <MedilinkSmallLogo className="verified-icon" />
        <IonLabel className="mn-vmc-member-id-label">
          <span className="mn-vmc-label">Date Issued</span>
          {dayjs(card.dateCreated).isValid()
            ? dayjs(card.dateCreated).format(DEFAULT_DATE_FORMAT)
            : "-"}
        </IonLabel>
      </div>
    </div>
  );
};

export default PayorCard;