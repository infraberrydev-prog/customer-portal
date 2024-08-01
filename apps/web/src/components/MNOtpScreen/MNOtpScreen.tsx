import { IonLabel } from "@ionic/react";
import { EmailIcon } from "../../assets";
import { MNButton } from "../MNButton/MNButton";

import "./MNOtpScreen.scss";
import MNOtpFields from "./MNOtpFields/MNOtpFields";
import { FC, memo } from "react";
import { useBreakpoint } from "../../utils/global";

interface iMNOtpScreen {
  handleSubmitOTP: () => void;
  emailAddress: string;
  backBtnLabel?: string;
  handleClickBack?: () => void;
}
const MNOtpScreen: FC<iMNOtpScreen> = ({
  handleSubmitOTP,
  emailAddress,
  backBtnLabel,
  handleClickBack,
}) => {
  const breakpoint = useBreakpoint();

  return (
    <div className={`otp-screen ${breakpoint}`}>
      <div className="otp-screen-ctnr mn-card secondary mn-border-color">
        <div className="otp-screen-title-text dark">
          <EmailIcon />
          <IonLabel className="otp-title">
            Let's verify your email address
          </IonLabel>
          <div className="subtext-email">
            <IonLabel className="subtext">
              Verify your account by entering the code we sent to
            </IonLabel>
            <IonLabel className="email">{emailAddress ?? "-"}</IonLabel>
          </div>
        </div>
        <MNOtpFields handleVerify={handleSubmitOTP} />
        {backBtnLabel && handleClickBack && (
          <MNButton
            className="otp-back-btn"
            fill="outline"
            onClick={handleClickBack}
          >
            {backBtnLabel}
          </MNButton>
        )}
      </div>
    </div>
  );
};

export default memo(MNOtpScreen);
