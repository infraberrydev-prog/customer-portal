import { IonLabel } from "@ionic/react";
import { EmailWhiteOutlineIcon } from "../../assets/index";
import { MNButton } from "../MNButton/MNButton";

import "./MNOtpScreen.scss";
import MNOtpFields from "./MNOtpFields/MNOtpFields";
import { FC, memo } from "react";
import { useBreakpoint } from "../../utils/global";
import { useLoginStore } from "pages/Landing/LogIn/useLoginStore";
import { maskEmail } from "../../utils/lib/common";

interface iMNOtpScreen {
  handleSubmitOTP: (otpCode: string) => void;
  emailAddress: string;
  backBtnLabel?: string;
  handleClickBack?: () => void;
  isVerifyError?: boolean;
  onOtpErrorChange?: () => void;
}

const MNOtpScreen: FC<iMNOtpScreen> = ({
  handleSubmitOTP,
  emailAddress,
  backBtnLabel,
  handleClickBack,
  isVerifyError,
  onOtpErrorChange,
}) => {
  const breakpoint = useBreakpoint();
  const { emailAddressDisplay } = useLoginStore();

  return (
    <div className={`otp-screen ${breakpoint}`}>
      <div className="otp-screen-ctnr mn-card secondary mn-border-color">
        <div className="otp-screen-title-text dark">
          <EmailWhiteOutlineIcon />
          <IonLabel className="otp-title">Account Verification</IonLabel>
          <div className="subtext-email">
            <IonLabel className="subtext">
              Verify your account by entering the code we sent via Email:
            </IonLabel>
            <IonLabel className="email">
              {maskEmail(emailAddressDisplay) ?? "-"}
            </IonLabel>
          </div>
        </div>
        <MNOtpFields
          handleVerify={handleSubmitOTP}
          email={emailAddress}
          isVerifyError={isVerifyError}
          onOtpErrorChange={onOtpErrorChange}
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
