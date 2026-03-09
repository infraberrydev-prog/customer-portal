import { ReactNode } from "react";
import { formatTime } from "utils/lib/common";
import { LABEL_BACK_TO_LOGIN, LABEL_PRODUCT_ACTIVATE, LABEL_VERIFY, ScreenNames } from "utils/lib/constants";

const createBaseConfig = () => ({
  mainText: "Verify your account by entering the code we sent to your registered email",
  emailRequired: false,
  title: "Account Verification",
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
});

  
export const CONFIG_BY_SCREEN: Record<
  string,
  {
    mainText: string;
    emailRequired: boolean;
    title: string;
    resendTextJsx: (isCooldown: boolean, timeLeft: number) => ReactNode;
    btnProceed: string;
    btnCancel: string;
   }
> = {
  [ScreenNames.LOGIN]: {
    ...createBaseConfig(),
  },
  [ScreenNames.CANT_LOGIN]: {
    ...createBaseConfig(),
    mainText: "Verify your account by entering the code we sent to",
    emailRequired: true,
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
  },
  [ScreenNames.PRODUCT_ACTIVATION]: {
    ...createBaseConfig(),
    mainText: "To activate, verify your account by entering the code we send to your registered email",
    title: "Verify and Activate",
    btnProceed: LABEL_PRODUCT_ACTIVATE,
    btnCancel: "Cancel",
  },
};