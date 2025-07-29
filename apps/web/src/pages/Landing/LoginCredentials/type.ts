import { LoginCredentialsData } from "types/User/users";

export type iHandleSubmitForm = (
  data: LoginCredentialsData,
  callBackFn?: () => void
) => Promise<void>;

export interface iResendOtp {
  loginCredentialsData?: LoginCredentialsData | null;
  handleResend?: iHandleSubmitForm;
}
