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
  isVerifyError, //  todo check this implementation, enhancement: create and move it to separate zustand store
}) => {
  const { renderPage } = useLoginStore();
  const { isCooldown, setIsCooldown, timeLeft, setTimeLeft } =
    useCountdownTimer({ cooldownTime: OTP_COOLDOWN });
  const breakpoint = useBreakpoint();
  const { width } = useWindowSize();
  const isSmallDevice = width <= 375;
  const [error, setError] = useState(false);
  const [otpCode, setOtpCode] = useState<string>("");
  const inputOtpCodeRef = useRef<HTMLIonInputElement>(null);

  useEffect(() => {
    // check if the rendered page is OTP page, since this component is loaded together with login page we have to reset timer
    if (renderPage === RENDER_PAGE.otp) {
      setIsCooldown(true);
      setTimeout(() => {
        inputOtpCodeRef.current?.setFocus();
      }, 100);
    }

    return () => {
      setOtpCode("");
    };
  }, [renderPage]);

  const { setFormLoading } = useFormsStore();

  useEffect(() => {
    setError(false);
  }, [otpCode]);

  useEffect(() => {
    setError(!!isVerifyError);
  }, [isVerifyError]);

  const handleSendOTP = async () => {
    setFormLoading(true);

    try {
      const response = await generateOtpSend({
        email,
      });
      if (response && response.success) {
        // Start cooldown
        const cooldownEndTime = Math.floor(Date.now() / 1000) + OTP_COOLDOWN;
        localStorage.setItem("cooldownEndTime", cooldownEndTime.toString());
        setIsCooldown(true);
        setTimeLeft(OTP_COOLDOWN);
      }
      setFormLoading(false);
    } catch (error) {
      console.log("error -- ", error);
      const errorResp = getApiErrorMsg(error as unknown as AxiosError);
      showToast("error", {
        message: errorResp,
      });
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
        <IonButton
          className={`otp-box ${!isEmpty(otpCode[0]) && "hasValue"} ${
            error && "error"
          } ion-no-margin ion-no-padding`}
          fill="clear"
          onClick={() => {
            inputOtpCodeRef.current?.setFocus();
          }}
        >
          {otpCode[0] ?? ""}
        </IonButton>
        <IonButton
          className={`otp-box ${!isEmpty(otpCode[1]) && "hasValue"} ${
            error && "error"
          } ion-no-margin ion-no-padding`}
          fill="clear"
          onClick={() => {
            inputOtpCodeRef.current?.setFocus();
          }}
        >
          {otpCode[1] ?? ""}
        </IonButton>
        <IonButton
          className={`otp-box ${!isEmpty(otpCode[2]) && "hasValue"} ${
            error && "error"
          } ion-no-margin ion-no-padding`}
          fill="clear"
          onClick={() => {
            inputOtpCodeRef.current?.setFocus();
          }}
        >
          {otpCode[2] ?? ""}
        </IonButton>
        <IonButton
          className={`otp-box ${!isEmpty(otpCode[3]) && "hasValue"} ${
            error && "error"
          } ion-no-margin ion-no-padding`}
          fill="clear"
          onClick={() => {
            inputOtpCodeRef.current?.setFocus();
          }}
        >
          {otpCode[3] ?? ""}
        </IonButton>
        <IonButton
          className={`otp-box ${!isEmpty(otpCode[4]) && "hasValue"} ${
            error && "error"
          } ion-no-margin ion-no-padding`}
          fill="clear"
          onClick={() => {
            inputOtpCodeRef.current?.setFocus();
          }}
        >
          {otpCode[4] ?? ""}
        </IonButton>
        <IonButton
          className={`otp-box ${!isEmpty(otpCode[5]) && "hasValue"} ${
            error && "error"
          } ion-no-margin ion-no-padding`}
          fill="clear"
          onClick={() => {
            inputOtpCodeRef.current?.setFocus();
          }}
        >
          {otpCode[5] ?? ""}
        </IonButton>
      </div>
    );
  }, [otpCode, error, breakpoint, isSmallDevice]);

  return (
    <div className="otp-fields">
      <div className="otp-fields-ctnr">
        {renderOtpBox}
        {/* todo check this implementation, enhancement: create and move it to separate zustand store */}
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
          onIonInput={(e) => {
            setOtpCode(e.target.value as string);
          }}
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
        onClick={() => {
          handleVerify(otpCode);
        }}
      >
        Verify
      </MNButton>
    </div>
  );
};

export default MNOtpFields;
