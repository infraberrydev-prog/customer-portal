import { memo, useMemo, useState } from "react";
import "./ForgotPasswordForm.scss";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { LockIcon } from "assets/index";
import {
  MNFormInput,
  MNFormInputProps,
} from "../../../../components/forms/MNFormInput/MNFormInput";
import { MNButton } from "../../../../components/MNButton/MNButton";
import { emailValidateChars, emailValidation } from "utils/lib/common";
import { isEmpty } from "lodash";
import { useNavigateAnimation } from "../../../../utils/hooks/useNavigateAnimation";
import { useFormsStore } from "../../../../stores/global/forms";
import { sendForgotPassword } from "../../../../services/auth";
import { showToast } from "../../../../components/MNToastMessage/MNToastMessage";
import { getApiErrorMsg } from "../../../../utils/global";
import { AxiosError } from "axios";
import {
  DEFAULT_MAX,
  DEFAULT_MIN_MAX,
} from "../../../../utils/lib/validations";

interface iForgotPwdForm {
  emailAddress: string;
}

const ForgotPasswordForm = () => {
  const { goTo } = useNavigateAnimation();

  const [isSubmitted, setIsSubmitted] = useState(false);

  const useFormMethods = useForm<iForgotPwdForm>({
    mode: "onChange",
    reValidateMode: "onChange",
  });
  const { handleSubmit, watch } = useFormMethods;

  const emailField: MNFormInputProps = {
    label: "Email Address",
    name: "emailAddress",
    type: "email",
    placeholder: "email@domain.ph",
    maxlength: DEFAULT_MAX,
    onKeyDown: (event: React.KeyboardEvent) => {
      const charCode = event.key;
      if (
        charCode === "Backspace" ||
        charCode === "Delete" ||
        charCode === "ArrowLeft" ||
        charCode === "ArrowRight" ||
        charCode === "Tab"
      ) {
        return;
      }

      if (event.key === " ") {
        event.preventDefault();
      }
    },
    rules: {
      required: "Email is required.",
      ...DEFAULT_MIN_MAX,
      pattern: emailValidation(),
      validate: emailValidateChars,
    },
  };

  const emailWatch = watch("emailAddress");

  const hasEmptyFields = useMemo(() => {
    const fieldsEmpty = isEmpty(emailWatch);

    return fieldsEmpty;
  }, [emailWatch]);

  const { setFormLoading } = useFormsStore();

  const onSubmit: SubmitHandler<iForgotPwdForm> = async (data) => {
    console.log("forgot-pwd -- ", data);
    setFormLoading(true);

    try {
      const response = await sendForgotPassword({
        email: data.emailAddress,
      });
      console.log("response ---- ", response);
      if (response && response.success) {
        setIsSubmitted(true);
      }
      setFormLoading(false);
    } catch (error) {
      console.log("error -- ", error);
      const errorResp = getApiErrorMsg(error as unknown as AxiosError);
      showToast("error", {
        message: errorResp,
      });
      setFormLoading(false);
    }
  };

  const backToLogin = () => {
    goTo(-1);
  };

  return (
    <div className="forgot-pwd-form-contents">
      <div className="forgot-pwd-form-card mn-card secondary mn-border-color">
        <div className="form-icon">
          <LockIcon />
        </div>
        <div className="form-title-desc dark">
          <div className="form-title">{`Forgot Password?`}</div>
          <div className="form-desc">
            {!isSubmitted
              ? "Input your account’s email address."
              : "A password reset link has been sent to your email."}
          </div>
        </div>

        <div className="form-fields">
          {!isSubmitted && (
            <>
              <FormProvider {...useFormMethods}>
                <MNFormInput {...emailField} />
                <MNButton
                  className="contact-btn-submit"
                  disabled={hasEmptyFields}
                  onClick={handleSubmit(onSubmit)}
                  isFormComponent
                >
                  Submit
                </MNButton>
              </FormProvider>
              <button onClick={backToLogin} className="btn-back">
                Back to Login
              </button>
            </>
          )}
          {isSubmitted && (
            <MNButton className="contact-btn-submit" onClick={backToLogin}>
              Back to Login
            </MNButton>
          )}
        </div>
      </div>
    </div>
  );
};

export default memo(ForgotPasswordForm);
