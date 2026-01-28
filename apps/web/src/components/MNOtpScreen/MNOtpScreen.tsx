import "./MNOtpScreen.scss";
import { FC, memo } from "react";
import { IonLabel } from "@ionic/react";
import { EmailWhiteOutlineIcon } from "assets/index";
import { iResendOtp } from "pages/Landing/LoginCredentials/type";
import { maskEmail } from "utils/lib/common";
import { useBreakpoint } from "utils/global";
import { useLoginStore } from "pages/Landing/LogIn/useLoginStore";
import { MNButton } from "../MNButton/MNButton";
import { ScreenNames } from "utils/lib/constants";
import { CONFIG_BY_SCREEN } from "components/MNOtpScreen/config";
import MNOtpFields from "./MNOtpFields/MNOtpFields";

interface iMNOtpScreen extends iResendOtp {
  handleSubmitOTP: (otpCode: string) => void;
  emailAddress: string;
  backBtnLabel?: string;
  handleClickBack?: () => void;
  isVerifyError?: boolean;
  onOtpErrorChange?: () => void;
  triggerBy: ScreenNames;
  isTimerReset?: boolean;
}

const MNOtpScreen: FC<iMNOtpScreen> = ({
  handleSubmitOTP,
  emailAddress,
  backBtnLabel,
  handleClickBack,
  isVerifyError,
  onOtpErrorChange,
  triggerBy,
  loginCredentialsData,
  handleResend,
  isTimerReset = false,
}) => {
  const breakpoint = useBreakpoint();
  const { emailAddressDisplay } = useLoginStore();
  const displayConfig =
    CONFIG_BY_SCREEN[triggerBy] || CONFIG_BY_SCREEN[ScreenNames.LOGIN];

  return (
    <div className={`otp-screen ${breakpoint}`}>
      <div className="otp-screen-ctnr mn-card secondary mn-border-color">
        <div className="otp-screen-title-text dark">
          <EmailWhiteOutlineIcon />
          <IonLabel className="otp-title">{displayConfig.title}</IonLabel>
          <div className="subtext-email">
            <IonLabel className="subtext">{displayConfig.mainText}</IonLabel>
            {displayConfig.emailRequired && (
              <IonLabel className="email">
                {maskEmail(emailAddressDisplay) ?? "-"}
              </IonLabel>
            )}
          </div>
        </div>
        <MNOtpFields
          handleVerify={handleSubmitOTP}
          email={emailAddress}
          isVerifyError={isVerifyError}
          onOtpErrorChange={onOtpErrorChange}
          triggerBy={triggerBy}
          handleResend={handleResend}
          loginCredentialsData={loginCredentialsData}
          isTimerReset={isTimerReset}
        />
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
