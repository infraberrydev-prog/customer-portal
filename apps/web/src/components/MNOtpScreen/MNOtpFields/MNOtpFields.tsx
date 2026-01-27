import "./MNOtpFields.scss";
import React, { useState, useRef, useEffect, ReactNode } from "react";
import { IonInput, IonLabel } from "@ionic/react";
import { formatTime } from "utils/lib/common";
import { generateOtpSend } from "services/auth";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
import { isEmpty } from "lodash";
import { iResendOtp } from "pages/Landing/LoginCredentials/type";
import { useCountdownTimer } from "utils/hooks/useCountdownTimer";
import { useFormsStore } from "stores/global/forms";
import { useLoginStore } from "pages/Landing/LogIn/useLoginStore";
import { useSubdomainValidator } from "utils/hooks/useSubdomainValidator";
import { useWindowSize } from "react-use";
import { showToast } from "../../MNToastMessage/MNToastMessage";
import { AxiosError } from "axios";
import { MNButton } from "../../MNButton/MNButton";
import { RENDER_PAGE } from "pages/Landing/LogIn/config";
import { LABEL_BACK_TO_LOGIN, LABEL_PRODUCT_ACTIVATE, LABEL_VERIFY, ScreenNames } from "utils/lib/constants";

const OTP_COOLDOWN = 300;

interface iMNOtpFields extends iResendOtp {
  handleVerify: (otpCode: string) => void;
  email: string;
  isVerifyError?: boolean;
  onOtpErrorChange?: () => void;
  triggerBy: ScreenNames;
  isTimerReset: boolean;
}

const CONFIG_BY_SCREEN: Record<
  string,
  {
    resendTextJsx: (isCooldown: boolean, timeLeft: number) => ReactNode;
    btnProceed: string;
    btnCancel: string;
  }
> = {
  [ScreenNames.LOGIN]: {
    resendTextJsx: (isCooldown: boolean, timeLeft: number) => {
      let timeLeftText = (
        <>
          <span>resend it</span>
        </>
      );
      let spanClass = "resend";
      if (isCooldown) {
        timeLeftText = <>resend it in {formatTime(timeLeft)}</>;
        spanClass = "";
      }

      return (
        <span className={spanClass}>
          Didn't get the code? You can {timeLeftText} or check your email
          address.
        </span>
      );
    },
    btnProceed: LABEL_VERIFY,
    btnCancel: LABEL_BACK_TO_LOGIN,
  },
  [ScreenNames.CANT_LOGIN]: {
    resendTextJsx: (isCooldown: boolean, timeLeft: number) => {
      let timeLeftText = <span>Resend</span>;
      let spanClass = "resend";
      if (isCooldown) {
        timeLeftText = <>Resend it in {formatTime(timeLeft)}</>;
        spanClass = "";
      }

      return (
        <span className={spanClass}>Didn't get the code? {timeLeftText}</span>
      );
    },
    btnProceed: LABEL_VERIFY,
    btnCancel: LABEL_BACK_TO_LOGIN,
  },
  [ScreenNames.PRODUCT_ACTIVATION]: {
    resendTextJsx: (isCooldown: boolean, timeLeft: number) => {
      let timeLeftText = (
        <>
          <span>resend it</span>
        </>
      );
      let spanClass = "resend";
      if (isCooldown) {
        timeLeftText = <>resend it in {formatTime(timeLeft)}</>;
        spanClass = "";
      }

      return (
        <span className={spanClass}>
          Didn't get the code? You can {timeLeftText} or check your email
          address.
        </span>
      );
    },
    btnProceed: LABEL_PRODUCT_ACTIVATE,
    btnCancel: "Cancel",
  },
};

const MNOtpFields: React.FC<iMNOtpFields> = ({
  handleVerify,
  email,
  isVerifyError,
  onOtpErrorChange,
  triggerBy,
  handleResend,
  loginCredentialsData,
  isTimerReset,
}) => {
  const { renderPage } = useLoginStore();
  const breakpoint = useBreakpoint();
  const { width } = useWindowSize();
  const isSmallDevice = width <= 375;
  const inputRefs = useRef<Array<HTMLIonInputElement | null>>([]);
  const { setFormLoading } = useFormsStore();
  const { otpError, setToken } = useLoginStore();
  const { hostNamePrefix } = useSubdomainValidator();

  const { isCooldown, timeLeft, setIsCooldown } = useCountdownTimer({
    cooldownTime: OTP_COOLDOWN,
  });

  const [error, setError] = useState(false);
  const [otpDigits, setOtpDigits] = useState<string[]>(Array(6).fill(""));

  const displayConfig =
    CONFIG_BY_SCREEN[triggerBy] || CONFIG_BY_SCREEN[ScreenNames.LOGIN];

  const otpCode = otpDigits.join("");

  const resetTimer = () => {
    const cooldownEndTime = Math.floor(Date.now() / 1000) + OTP_COOLDOWN;
    localStorage.setItem("cooldownEndTime", cooldownEndTime.toString());
    setIsCooldown(true);
  };

  const runTimer = () => {
    const storedCooldownEndTime = localStorage.getItem("cooldownEndTime");
    const now = Math.floor(Date.now() / 1000);
    if (!storedCooldownEndTime || parseInt(storedCooldownEndTime, 10) <= now) {
      const newEndTime = now + OTP_COOLDOWN;
      localStorage.setItem("cooldownEndTime", newEndTime.toString());
      setIsCooldown(true);
    }
  };

  useEffect(() => {
    if (renderPage === RENDER_PAGE.otp) {
      if (isTimerReset) {
        resetTimer();
      } else {
        runTimer();
      }
      setTimeout(() => {
        inputRefs.current[0]?.setFocus();
      }, 100);
    }
    return () => {
      setOtpDigits(Array(6).fill(""));
      setError(false);
    };
  }, [renderPage, setIsCooldown, isTimerReset]);

  useEffect(() => {
    setError(false);
  }, [otpCode]);

  useEffect(() => {
    setError(!!isVerifyError);
    if (isVerifyError && onOtpErrorChange) {
      onOtpErrorChange(); // Notify parent when error appears
    }
  }, [isVerifyError]);

  const handleSendOTP = async () => {
    setFormLoading(true);
    try {
      let response = null;
      if (
        handleResend !== undefined &&
        typeof handleResend === "function" &&
        loginCredentialsData
      ) {
        await handleResend(loginCredentialsData, resetTimer);
      } else {
        response = await generateOtpSend({ 
          email: email, 
          urlHostnameOrigin: hostNamePrefix || "", 
        });
        if (response?.success) {
          resetTimer();
          setToken(response.token);
        }
      }
    } catch (error) {
      const errorResp = getApiErrorMsg(error as AxiosError);
      showToast("error", { message: errorResp });
      setToken("");
    } finally {
      setFormLoading(false);
    }
  };

  const handleChange = (index: number, value: string) => {
    const val = value.replace(/\D/g, ""); // Allow only digits
    const digits = [...otpDigits];

    if (val.length === 6) {
      // User pasted entire OTP
      const split = val.split("").slice(0, 6);
      setOtpDigits(split);
      inputRefs.current[5]?.setFocus();
      return;
    }

    digits[index] = val.slice(-1); // Use only last digit
    setOtpDigits(digits);

    // Auto-move forward
    if (val && index < 5) {
      inputRefs.current[index + 1]?.setFocus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.setFocus();
    }
  };

  const renderOtpInputs = () => (
    <div
      className={`otp-fields-box ${breakpoint} ${
        isSmallDevice && "isSmallDevice"
      }`}
    >
      {otpDigits.map((digit, index) => (
        <IonInput
          key={index}
          ref={(ref) => (inputRefs.current[index] = ref)}
          className={`otp-box ${digit && "hasValue"} ${error && "error"}`}
          type="tel"
          inputmode="numeric"
          maxlength={1}
          value={digit}
          onIonInput={(e) =>
            handleChange(index, (e.detail.value ?? "") as string)
          }
          onKeyDown={(e) => handleKeyDown(index, e)}
          autocomplete={index === 0 ? "one-time-code" : undefined}
          onFocus={(e) => {
            const inputEl = e.target as unknown as HTMLInputElement;
            const val = inputEl.value || "";
            // Always move caret to the end
            setTimeout(() => {
              inputEl.setSelectionRange(val.length, val.length);
            }, 0);
          }}
          onPaste={
            index === 0
              ? (e: React.ClipboardEvent<HTMLIonInputElement>) => {
                  const paste = e.clipboardData?.getData("text").trim() ?? "";
                  if (/^\d{6}$/.test(paste)) {
                    const split = paste.slice(0, 6).split("");
                    setOtpDigits(split);
                    inputRefs.current[5]?.setFocus();
                    e.preventDefault();
                  }
                }
              : undefined
          }
        />
      ))}
    </div>
  );

  return (
    <div className="otp-fields">
      <div className="otp-fields-ctnr">
        {renderOtpInputs()}
        {error && (
          <IonLabel className="mn-otp-error">
            {otpError}
            {/* Incorrect OTP. Please check and try again. */}
          </IonLabel>
        )}
        <button
          className="otp-resend-btn"
          onClick={handleSendOTP}
          disabled={isCooldown}
        >
          {displayConfig.resendTextJsx(isCooldown, timeLeft)}
        </button>
      </div>
      <MNButton
        disabled={isEmpty(otpCode) || otpCode.length < 6}
        className="otp-verify-btn"
        onClick={() => handleVerify(otpCode)}
      >
       {displayConfig.btnProceed} 
      </MNButton>
    </div>
  );
};

export default MNOtpFields;
