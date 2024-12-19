import "./VerifyCode.scss";
import { useParams } from "react-router-dom";
import { RENDER_PAGE } from "../config";
import { useResetPwdStore } from "../useResetPwdStore";
import { useEffect } from "react";
import { validateChangePasswordRequest } from "../../../../services/auth";
import { getApiErrorMsg } from "../../../../utils/global";
import { AxiosError } from "axios";

const VerifyCode = () => {
  const { token } = useParams();
  const { setRenderPage, setEmailAddress, setChangeToken, setIsValidRequest } =
    useResetPwdStore();
  const handleValidateToken = async () => {
    try {
      const response = await validateChangePasswordRequest({
        changeToken: token ?? "",
      });
      console.log("response ---- ", response);
      if (response && response.success) {
        setIsValidRequest(true);
        setEmailAddress(response.email);
        setChangeToken(token ?? "");
        setRenderPage(RENDER_PAGE.resetPassword);
      }
    } catch (error) {
      const errorResp = getApiErrorMsg(error as unknown as AxiosError);
      console.log("errorResp -- ", errorResp);
      setIsValidRequest(false);
      setRenderPage(RENDER_PAGE.tokenExpired);
    }
  };

  useEffect(() => {
    if (token) {
      handleValidateToken();
    }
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
