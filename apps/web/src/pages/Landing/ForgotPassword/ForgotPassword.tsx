import "./ForgotPassword.scss";

import { useBreakpoint } from "utils/global";
import ForgotPasswordForm from "./ForgotPasswordForm/ForgotPasswordForm";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import { SiteLogo } from "../../../assets";

const ForgotPassword = () => {
  const breakpoint = useBreakpoint();

  return (
    <MNPageNavAnimation>
      <div className={`forgot-pwd-page-content ${breakpoint}`}>
        <div className="mn-bg-pattern" />
        <div className="forgot-pwd-form-container">
          <SiteLogo className={`mn-public-form-logo ${breakpoint}`} />
          <ForgotPasswordForm />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default ForgotPassword;
