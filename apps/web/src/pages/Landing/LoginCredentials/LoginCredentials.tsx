import "./LoginCredentials.scss";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { useBreakpoint } from "utils/global";
import LoginCredentialsForm from "./LoginCredentialsForm/LoginCredentialsForm";
import { SiteLogo } from "assets/index";

const LoginCredentials = () => {
  const breakpoint = useBreakpoint();

  // TODO: refactor this - use swiper, follow the login of Login, if submit should slide to OTP screen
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
