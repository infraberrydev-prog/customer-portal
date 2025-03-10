import "./LoginCredentials.scss"
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "utils/global";
import LoginCredentialsForm from "./LoginCredentialsForm/LoginCredentialsForm";
import { SiteLogo } from "assets/index";
//import ForgotPasswordForm from "../ForgotPassword/ForgotPasswordForm/ForgotPasswordForm";

const LoginCredentials = () => {
  const breakpoint = useBreakpoint();

  return (
    <MNPageNavAnimation>
      <div className={`login-credentials-page-content ${breakpoint}`}>
        <div className="mn-bg-pattern" />
        <div className="login-credentials-form-container">
          <SiteLogo className="login-credentials-form-logo" />
          <LoginCredentialsForm />
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default LoginCredentials;