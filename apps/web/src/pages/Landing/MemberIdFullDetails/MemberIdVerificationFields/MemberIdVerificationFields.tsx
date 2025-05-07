import { IonButton, IonInput, IonLabel } from "@ionic/react";
import { isEmpty } from "lodash";
import React, { useState, useMemo, useRef, useEffect } from "react";
import "./MemberIdVerificationFields.scss";
import { useWindowSize } from "react-use";
import { MNButton } from "components/MNButton/MNButton";
interface iMNOtpFields {
  handleVerify: (otpCode: string) => void;
  isVerifyError?: boolean;
}

const MNOtpFields: React.FC<iMNOtpFields> = ({
  handleVerify,
  isVerifyError,
}) => {
  const { width } = useWindowSize();
  const isSmallDevice = width <= 375;
  const [error, setError] = useState(false);
  const [otpCode, setOtpCode] = useState<string>("");
  const inputOtpCodeRef = useRef<HTMLIonInputElement>(null);

  useEffect(() => {
    setError(false);
  }, [otpCode]);

  useEffect(() => {
    setError(!!isVerifyError);
  }, [isVerifyError]);

  const renderOtpBox = useMemo(() => {
    return (
      <div
        className={`verification-fields-box ${
          isSmallDevice && "isSmallDevice"
        }`}
      >
        <IonButton
          className={`verification-box ${!isEmpty(otpCode[0]) && "hasValue"} ${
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
          className={`verification-box ${!isEmpty(otpCode[1]) && "hasValue"} ${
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
          className={`verification-box ${!isEmpty(otpCode[2]) && "hasValue"} ${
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
          className={`verification-box ${!isEmpty(otpCode[3]) && "hasValue"} ${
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
          className={`verification-box ${!isEmpty(otpCode[4]) && "hasValue"} ${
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
          className={`verification-box ${!isEmpty(otpCode[5]) && "hasValue"} ${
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
  }, [otpCode, error]);

  return (
    <div className="verification-fields">
      <div className="verification-fields-ctnr">
        {renderOtpBox}
        {error && (
          <IonLabel className="mn-verification-error">
            Incorrect Date of Birth. Please check and try again.
          </IonLabel>
        )}
        <IonInput
          ref={inputOtpCodeRef}
          className="verification-input-field"
          hidden={true}
          maxlength={6}
          onIonInput={(e) => {
            setOtpCode(e.target.value as string);
          }}
        ></IonInput>
      </div>
      <MNButton
        disabled={isEmpty(otpCode) || otpCode.length < 6}
        className="verification-verify-btn"
        onClick={() => {
          handleVerify(otpCode);
        }}
      >
        Continue
      </MNButton>
    </div>
  );
};

export default MNOtpFields;
