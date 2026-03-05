import "./MediflexCardView.scss";
import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { IonIcon, IonImg, IonLabel } from "@ionic/react";
import { eyeOffOutline, eyeOutline, personCircleOutline } from "ionicons/icons";
import { MediflexWatermark, MedilinkSmallLogo } from "assets/index";
import { isEmpty } from "lodash";
import { useBreakpoint } from "utils/global";
import { MediflexCard } from "pages/InApp/Home/EmployeeView/provider";
import { formatCardNumber, formatContactNumber, formatToTitleCase, maskNumber } from "utils/lib/common";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import { DEFAULT_DATE_FORMAT } from "utils/lib/validations";
import { APP_URL } from "types/Global/constants";
import ROUTES_URL from "routes/constants/routes";
import PersonalInfo from "../PersonalInfo/PersonalInfo";
import dayjs from "dayjs";
import Logo from "assets/logo.svg";
import MemberAddressInfo from "../MemberAddressInfo/MemberAddressInfo";

const MediflexCardView = ({
  card,
  isFlipped,
}:{
  card: MediflexCard,
  isFlipped: boolean,
}) => {
  const breakpoint = useBreakpoint();
  const [isVisible, setIsVisible] = useState(false);
  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  const { MemberInfo, AddressInfo } = MemberAddressInfo();
  
  const frontView = (
    <>
      <div className="mn-vcd-header">
        <IonImg
          className="mn-vcd-img-company"
          src={card.cardAssets.logo}
        />
        <div className="mn-vcd-card-info-content">
          <div className="photo-cntr">
            {!isEmpty(card.faceUrl) ? (
              <IonImg
                className="mn-vcd-img-photo"
                src={card.faceUrl}
              />
            ) : (
              <IonIcon
                icon={personCircleOutline}
                className="mn-vcd-img-photo default"
              />
            )}
            <MediflexWatermark className="mn-vcd-watermark" />
          </div>
        </div>
      </div>
      <div className="mn-vcd-card-front non-payor">
        <div className="mn-vcd-card-info">
          <div className="mn-vcd-personal-card-info">
            <IonLabel className="mn-vcd-member-name non-payor">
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
            <IonLabel className="mn-vcd-member-id-label">
              Card Number
            </IonLabel>
          </div>
        </div>
        <div className="mn-vcd-body">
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
      <div className="mn-vcd-body-back">
        <IonLabel className="mn-vcd-title">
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
            value={formatContactNumber(card?.orgContactNumber) || "-"}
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
      <div className="mn-vcd-body-back">
        <IonLabel className="mn-vcd-title">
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

  const frontViewRevlink = (
    <>
      <div className="mn-vcd-header">
        <div className="mn-vcd-card-info-content">
          <div className="photo-cntr">
            {!isEmpty(card.faceUrl) ? (
              <IonImg
                className="mn-vcd-img-photo"
                src={card.faceUrl}
              />
            ) : (
              <IonIcon
                icon={personCircleOutline}
                className="mn-vcd-img-photo default"
              />
            )}
            <MediflexWatermark className="mn-vcd-watermark" />
          </div>
        </div>
      </div>
      <div className="mn-vcd-card-front non-payor">
        <div className="mn-vcd-card-info">
          <div className="mn-vcd-personal-card-info">
            <IonLabel className="mn-vcd-member-name non-payor">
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
            <IonLabel className="mn-vcd-member-id-label">
              Card Number
            </IonLabel>
          </div>
        </div>
        <div className="mn-vcd-body">
          {MemberInfo}
        </div>
        <div className="mn-vcd-body">
          {AddressInfo}
        </div>
      </div>
    </>
  );

  return (
    <div className={`mn-main-vcd-details-cntr ${breakpoint}`}>
      <div className={`mn-vcd-bg-pattern`} />
      {!card?.isEmployee 
        ? frontViewRevlink
        : isFlipped ? frontView : backView}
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

export default MediflexCardView;