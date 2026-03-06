import { IonLabel } from "@ionic/react";
import { EmailWhiteOutlineIcon } from "../../assets/index";
import { MNButton } from "../MNButton/MNButton";

import "./MNOtpScreen.scss";
import MNOtpFields from "./MNOtpFields/MNOtpFields";
import { FC, memo } from "react";
import { useBreakpoint } from "../../utils/global";
import { useLoginStore } from "pages/Landing/LogIn/useLoginStore";
import { maskEmail } from "../../utils/lib/common";
import { ScreenNames } from "utils/lib/constants";
import { iResendOtp } from "pages/Landing/LoginCredentials/type";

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

const CONFIG_BY_SCREEN: Record<
  string,
  {
    mainText: string;
    emailRequired: boolean;
  }
> = {
  [ScreenNames.LOGIN]: {
    mainText:
      "Verify your account by entering the code we sent to your registered email",
    emailRequired: false,
  },
  [ScreenNames.CANT_LOGIN]: {
    mainText: "Verify your account by entering the code we sent to",
    emailRequired: true,
  },
};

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
          <IonLabel className="otp-title">Account Verification</IonLabel>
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
