import { useState } from "react";
import QRCode from "react-qr-code";
import { IonLabel, IonImg, IonIcon } from "@ionic/react";
import { eyeOffOutline, eyeOutline } from "ionicons/icons";
import "./ViewMemberCardDetails.scss";
import { MNButton } from "components/MNButton/MNButton";
import { MediflexSmallLogo, MediflexWatermark } from "assets/index";
import CardFrontView from "./CardFrontView/CardFrontView";
import CardBackView from "./CardBackView/CardBackView";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";
import ROUTES_URL from "routes/constants/routes";
import { useAuthStore } from "stores/global/auth";
import { useMemberData } from "../provider";
import dayjs from "dayjs";
import { DEFAULT_DATE_FORMAT } from "../../../../../../utils/lib/validations";

const APP_URL = import.meta.env.VITE_APP_URL;

const ViewMemberCardDetails = () => {
  const { authUser } = useAuthStore();
  const [isVisible, setIsVisible] = useState(false);
  const [showFrontView, setShowFrontView] = useState(true);
  const memberData = useMemberData();
  const breakpoint = useBreakpoint();
  const { hideDialog } = useMNDialogStore();

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  // Function to mask all but the last 4 digits
  const maskNumber = (text: string) => {
    return text.replace(
      /(\d{4})[- ]?(\d{4})[- ]?(\d{4})[- ]?/,
      "**** **** **** "
    );
  };

  return (
    <div className={`card-details-container ${breakpoint}`}>
      <div className={`vmc-details-main-bg `}>
        <div className="vmc-details-cntr">
          <div
            className={`vmc-bg-pattern ${
              !showFrontView && "bg-position-bottom"
            }`}
          />
          <div className="vmc-details-header">
            {authUser && authUser.employmentInformation.account.logoUrl && (
              <IonImg
                className="vmc-img-company"
                src={authUser.employmentInformation.account.logoUrl}
              />
            )}
            {showFrontView && (
              <div className="vmc-card-info-content">
                <div className="photo-cntr">
                  <IonImg className="vmc-img-photo" src={memberData.faceUrl} />
                  <MediflexWatermark className="vmc-watermark" />
                </div>
                <div className="vmc-card-info">
                  <div className="vmc-qr-card">
                    <QRCode
                      value={`${APP_URL}${ROUTES_URL.member.certificate
                        .replace(/^\//, "")
                        .replace(":id", memberData.id)}`}
                      className="summary-qr-code"
                      size={90}
                      style={{ height: "auto", maxWidth: "100%" }}
                      viewBox={`0 0 90 90`}
                    />
                  </div>
                  <div className="vmc-personal-card-info">
                    <IonLabel className="vmc-member-name">
                      {memberData.firstName}{" "}
                      {`${
                        memberData.middleName
                          ? `${memberData.middleName?.charAt(0)}.`
                          : ""
                      }`}{" "}
                      {memberData.lastName}
                    </IonLabel>
                    <IonLabel className="vmc-member-id">
                      <span>
                        {isVisible
                          ? memberData.cardNumber
                          : maskNumber(memberData.cardNumber)}
                      </span>

                      <IonIcon
                        className="vmc-member-eye-icon"
                        onClick={toggleVisibility}
                        icon={isVisible ? eyeOutline : eyeOffOutline}
                      />
                    </IonLabel>
                    <IonLabel className="vmc-member-id-label">
                      Mediflex ID
                    </IonLabel>
                  </div>
                </div>
              </div>
            )}
          </div>

          {showFrontView ? <CardFrontView /> : <CardBackView />}

          <div className="vmc-details-footer">
            <MediflexSmallLogo className="verified-icon" />
            <IonLabel className="vmc-member-id-label">
              <span className="vmc-label">Date Issued</span>
              {`${dayjs(memberData.dateIssued).format(DEFAULT_DATE_FORMAT)}`}
            </IonLabel>
          </div>
        </div>
        <div className="vmc-member-card-cta">
          <MNButton onClick={() => setShowFrontView(!showFrontView)}>{`Show ${
            !showFrontView ? "Front" : "Back"
          } ID`}</MNButton>
          <MNButton
            onClick={hideDialog}
            fill="outline"
            className={`vmc-member-card-cta-close `}
          >
            Close ID
          </MNButton>
        </div>
      </div>
    </div>
  );
};

export default ViewMemberCardDetails;
