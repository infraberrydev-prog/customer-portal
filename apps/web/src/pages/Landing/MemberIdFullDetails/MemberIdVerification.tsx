import { IonLabel } from "@ionic/react";

import "./MemberIdFullDetails.scss";

import { FC, memo } from "react";
import { useBreakpoint } from "utils/global";
import MemberIdVerificationFields from "./MemberIdVerificationFields/MemberIdVerificationFields";

interface iMemberIdVerificationProps {
  handleSubmitOTP: (otpCode: string) => void;
  handleClickBack?: () => void;
  isVerifyError?: boolean;
}

const MemberIdVerification: FC<iMemberIdVerificationProps> = ({
  handleSubmitOTP,
  isVerifyError,
}) => {
  const breakpoint = useBreakpoint();

  return (
    <div className={`full-details-screen ${breakpoint}`}>
      <div className="full-details-screen-ctnr mn-card secondary mn-border-color">
        <div className="full-details-screen-title-text dark">
          <IonLabel className="full-details-title">
            View Dependent’s Digital ID
          </IonLabel>
          <div className="subtext-email">
            <IonLabel className="subtext">
              To proceed, please enter the dependent’s date of birth in the{" "}
              <strong>(MM-DD-YY)</strong> format.
            </IonLabel>
          </div>
        </div>
        <MemberIdVerificationFields
          handleVerify={handleSubmitOTP}
          isVerifyError={isVerifyError}
        />
      </div>
    </div>
  );
};

export default memo(MemberIdVerification);
