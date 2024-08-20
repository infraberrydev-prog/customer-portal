import "./VerifyCode.scss";
import { useParams } from "react-router-dom";
import { RENDER_PAGE } from "../config";
import { useResetPwdStore } from "../useResetPwdStore";
import { useEffect } from "react";

const VerifyCode = () => {
  const { token } = useParams();
  const { setRenderPage } = useResetPwdStore();

  useEffect(() => {
    setTimeout(() => {
      const redirect =
        token === "token"
          ? RENDER_PAGE.resetPassword
          : RENDER_PAGE.tokenExpired;
      setRenderPage(redirect);
    }, 1000);
  }, [token]);
  return (
    <div className="verify-code-contents">
      <div className="verify-code-card mn-card secondary mn-border-color">
        <div className="verify-code-content-loader">Verifying...</div>
      </div>
    </div>
  );
};

export default VerifyCode;
