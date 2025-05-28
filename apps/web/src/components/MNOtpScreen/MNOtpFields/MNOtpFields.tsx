import { IonButton, IonInput, IonLabel } from "@ionic/react";
import { isEmpty } from "lodash";
import React, { useState, useMemo, useRef, useEffect } from "react";

import "./MNOtpFields.scss";
import { useCountdownTimer } from "../../../utils/hooks/useCountdownTimer";
import { formatTime } from "../../../utils/lib/common";
import { MNButton } from "../../MNButton/MNButton";
import { useWindowSize } from "react-use";
import { useFormsStore } from "../../../stores/global/forms";
import { generateOtpSend } from "../../../services/auth";
import { showToast } from "../../MNToastMessage/MNToastMessage";
import { getApiErrorMsg, useBreakpoint } from "../../../utils/global";
import { AxiosError } from "axios";
import { useLoginStore } from "pages/Landing/LogIn/useLoginStore";
import { RENDER_PAGE } from "pages/Landing/LogIn/config";

const OTP_COOLDOWN = 300;
interface iMNOtpFields {
  handleVerify: (otpCode: string) => void;
  email: string;
  isVerifyError?: boolean;
}

const MNOtpFields: React.FC<iMNOtpFields> = ({
  handleVerify,
  email,
  isVerifyError,
}) => {
  const { renderPage } = useLoginStore();
  const breakpoint = useBreakpoint();
  const { width } = useWindowSize();
  const isSmallDevice = width <= 375;
  const [error, setError] = useState(false);
  const [otpCode, setOtpCode] = useState<string>("");
  const inputOtpCodeRef = useRef<HTMLIonInputElement>(null);
  const { setFormLoading } = useFormsStore();

  const { isCooldown, timeLeft, setIsCooldown } = useCountdownTimer({
    cooldownTime: OTP_COOLDOWN,
  });

  useEffect(() => {
    if (renderPage === RENDER_PAGE.otp) {
      const storedCooldownEndTime = localStorage.getItem("cooldownEndTime");
      const now = Math.floor(Date.now() / 1000);
      if (
        !storedCooldownEndTime ||
        parseInt(storedCooldownEndTime, 10) <= now
      ) {
        const newEndTime = now + OTP_COOLDOWN;
        localStorage.setItem("cooldownEndTime", newEndTime.toString());
        setIsCooldown(true);
      }
      setTimeout(() => {
        inputOtpCodeRef.current?.setFocus();
      }, 100);
    }
    return () => {
      setOtpCode("");
    };
  }, [renderPage, setIsCooldown]);

  useEffect(() => {
    setError(false);
  }, [otpCode]);

  useEffect(() => {
    setError(!!isVerifyError);
  }, [isVerifyError]);

  const handleSendOTP = async () => {
    setFormLoading(true);
    try {
      const response = await generateOtpSend({ email });
      if (response && response.success) {
        const cooldownEndTime = Math.floor(Date.now() / 1000) + OTP_COOLDOWN;
        localStorage.setItem("cooldownEndTime", cooldownEndTime.toString());
        setIsCooldown(true);
      }
    } catch (error) {
      console.log("error -- ", error);
      const errorResp = getApiErrorMsg(error as unknown as AxiosError);
      showToast("error", {
        message: errorResp,
      });
    } finally {
      setFormLoading(false);
    }
  };

  const renderOtpBox = useMemo(() => {
    return (
      <div
        className={`otp-fields-box ${breakpoint} ${
          isSmallDevice && "isSmallDevice"
        }`}
      >
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <IonButton
            key={index}
            className={`otp-box ${!isEmpty(otpCode[index]) && "hasValue"} ${
              error && "error"
            } ion-no-margin ion-no-padding`}
            fill="clear"
            onClick={() => inputOtpCodeRef.current?.setFocus()}
          >
            {otpCode[index] ?? ""}
          </IonButton>
        ))}
      </div>
    );
  }, [otpCode, error, breakpoint, isSmallDevice]);

  return (
    <div className="otp-fields">
      <div className="otp-fields-ctnr">
        {renderOtpBox}
        {error && (
          <IonLabel className="mn-otp-error">
            Incorrect OTP. Please check and try again.
          </IonLabel>
        )}
        <IonInput
          ref={inputOtpCodeRef}
          className="otp-input-field"
          hidden={true}
          maxlength={6}
          onIonInput={(e) => setOtpCode(e.target.value as string)}
        ></IonInput>
        <button
          className="otp-resend-btn"
          onClick={handleSendOTP}
          disabled={isCooldown}
        >
          {isCooldown ? (
            `I didn't receive a code ${formatTime(timeLeft)}`
          ) : (
            <span className="resend">
              I didn't receive a code, <span>Resend</span>
            </span>
          )}
        </button>
      </div>
      <MNButton
        disabled={isEmpty(otpCode) || otpCode.length < 6}
        className="otp-verify-btn"
        onClick={() => handleVerify(otpCode)}
      >
        Verify
      </MNButton>
    </div>
  );
};

export default MNOtpFields;
