import "./ForgotPassword.scss";

import { useBreakpoint } from "utils/global";
import ForgotPasswordForm from "./ForgotPasswordForm/ForgotPasswordForm";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";

const ForgotPassword = () => {
  const breakpoint = useBreakpoint();

  return (
    <MNPageNavAnimation>
      <div className={`forgot-pwd-page-content ${breakpoint}`}>
        <div className="mn-bg-pattern" />
        <div className="forgot-pwd-form-container">
          <ForgotPasswordForm />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default ForgotPassword;
