import "./MediflexCard.scss";
import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { IonIcon, IonImg, IonLabel } from "@ionic/react";
import { eyeOffOutline, eyeOutline, personCircleOutline } from "ionicons/icons";
import { MediflexWatermark, MedilinkSmallLogo } from "assets/index";
import { isEmpty } from "lodash";
import { mediflexCard } from "pages/InApp/Home/EmployeeView/provider";
import { formatCardNumber, formatContactNumber, formatToTitleCase, maskNumber } from "utils/lib/common";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import { DEFAULT_DATE_FORMAT } from "utils/lib/validations";
import ROUTES_URL from "routes/constants/routes";
import PersonalInfo from "components/MNStackedCard/MNViewMemberCardDetails/CardFrontView/PersonalInfo";
import dayjs from "dayjs";
import Logo from "assets/logo.svg";

const APP_URL = import.meta.env.VITE_APP_URL;

const MediflexCard = ({
  card,
  isFlipped,
}:{
  card: mediflexCard,
  isFlipped: boolean,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };
  
  const frontView = (
    <>
      <div className="mn-vmc-details-header">
        <IonImg
          className="mn-vmc-img-company"
          src={card.cardAsset.logo}
        />
        <div className="mn-vmc-card-info-content">
          <div className="photo-cntr">
            {!isEmpty(card.faceUrl) ? (
              <IonImg
                className="mn-vmc-img-photo"
                src={card.faceUrl}
              />
            ) : (
              <IonIcon
                icon={personCircleOutline}
                className="mn-vmc-img-photo"
                style={{ color: "#DCDEE2" }}
              />
            )}
            <MediflexWatermark className="mn-vmc-watermark" />
          </div>
        </div>
      </div>
      <div className="mn-vmc-card-front non-payor">
        <div className="mn-vmc-card-info">
          <div className="mn-vmc-personal-card-info">
            <IonLabel className="mn-vmc-member-name non-payor">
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
            <IonLabel className="mn-vmc-member-id-label">
              Card Number
            </IonLabel>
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
              size={120}
            ></QRCodeSVG>
          </div>
          <PersonalInfo />
        </div>
      </div>
    </>
  );

  const backView = (
    <>
      <div className="mn-vmc-details-body">
        <IonLabel className="mn-vmc-details-title">
          Employment Information
        </IonLabel>
        <div className="mn-flex fields">
          <div className="col-6">
            <KeyValuePair
              keyText="Employee Number"
              className="no-ellipsis"
              value={card.employeeNumber || "-"}
            />
          </div>
          <div className="col-6">
            <KeyValuePair
              keyText="Position"
              className="no-ellipsis"
              value={card.employeePosition || "-"}
            />
          </div>
        </div>
        <div className="mn-flex wrap fields">
          <KeyValuePair
            className="no-ellipsis"
            keyText="Hire Date"
            value={card.dateHired?.toUpperCase() || "-"}
          />
        </div>
        <div className="mn-flex wrap fields">
          <KeyValuePair
            keyText="Organization Contact Number"
            value={formatContactNumber(card.orgContactNumber) || "-"}
          />
        </div>
        <div className="backcard-address-container mn-flex wrap fields">
          <KeyValuePair
            className="backcard-address no-ellipsis"
            keyText="Organization Address"
            value={card.orgAddress || "-"}
          />
        </div>
        <div className="sign-back-cntr">
          <div className="e-signature-cntr">
            <div className="e-sign-label">Authorized Signatory</div>
            {!isEmpty(card.authorizedESig) && (
              <IonImg
                className="e-sign-back-photo"
                src={card.authorizedESig}
              />
            )}
          </div>
          {!isEmpty(card.authorizedESig) ? (
            <IonLabel className="e-sign-name">
              {card.authorizedSignatory}
            </IonLabel>
          ) : (
            "-"
          )}
        </div>
      </div>
      <div className="mn-vmc-details-body">
        <IonLabel className="mn-vmc-details-title">
          In case of emergency, please notify:
        </IonLabel>
        <div className="mn-flex wrap fields">
          <KeyValuePair
            keyText="Full Name"
            value={card.emergencyName || "-"}
          />
        </div>
        <div className="backcard-address-container mn-flex wrap fields">
          <KeyValuePair
            keyText="Address"
            className="backcard-address no-ellipsis"
            value={card.emergencyAddress || "-"}
          />
        </div>
        <div className="mn-flex wrap fields">
          <KeyValuePair
            keyText="Mobile Number"
            value={
              card && !isEmpty(card.emergencyMobileNumber)
                ? formatContactNumber(
                  card.emergencyMobileNumber ?? ""
                  ) ?? "-"
                : "-"
            }
          />
        </div>
      </div>
    </>
  );

  return (
    <div className="mn-main-vmc-details-cntr">
      <div className={`mn-vmc-bg-pattern`} />
      {isFlipped ? frontView : backView}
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

export default MediflexCard;